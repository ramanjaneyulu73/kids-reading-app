const speechEngine = {
    synth: window.speechSynthesis,
    recognition: null,
    currentUtterance: null,
    voices: [],
    preferredVoice: null,

    init: function() {
        this.loadVoices();
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = this.loadVoices.bind(this);
        }

        // Initialize Speech Recognition if available
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-IN'; // Indian English by default for CBSE context
        }
    },

    loadVoices: function() {
        this.voices = this.synth.getVoices();
        // Strictly enforce Indian English ('en-IN') for CBSE context, fallback to GB if missing
        this.preferredVoice = this.voices.find(v => v.lang === 'en-IN' && v.name.includes('Female')) || 
                              this.voices.find(v => v.lang === 'en-IN') || 
                              this.voices.find(v => v.lang === 'en-GB') || 
                              this.voices[0];
    },

    speak: function(text, rate = 1.0, onBoundaryCallback = null, onEndCallback = null) {
        if (this.synth.speaking) {
            this.synth.cancel();
        }

        if (!text) return;

        this.currentUtterance = new SpeechSynthesisUtterance(text);
        if (this.preferredVoice) this.currentUtterance.voice = this.preferredVoice;
        this.currentUtterance.rate = rate;
        this.currentUtterance.pitch = 1.2; // Kid-friendly pitch
        // Force Indian English language attribute on utterance
        this.currentUtterance.lang = 'en-IN'; 

        if (onBoundaryCallback) {
            this.currentUtterance.onboundary = (event) => {
                if (event.name === 'word') {
                    onBoundaryCallback(event.charIndex, event.charLength);
                }
            };
        }

        if (onEndCallback) {
            this.currentUtterance.onend = onEndCallback;
        }

        this.synth.speak(this.currentUtterance);
    },

    speakPhoneme: function(letter) {
        // To prevent Android TTS from spelling out "s-s-s" or reading "ih" as an acronym,
        // we use standard schwa-based phonetic syllables. This forces the TTS engine to 
        // read it as a single fast sound.
        const phonicsMap = {
            'a': 'ah', 'b': 'buh', 'c': 'kuh', 'd': 'duh', 'e': 'ehh', 
            'f': 'fuh', 'g': 'guh', 'h': 'huh', 'i': 'ihh', 'j': 'juh',
            'k': 'kuh', 'l': 'luh', 'm': 'muh', 'n': 'nuh', 'o': 'aw',
            'p': 'puh', 'q': 'kwuh', 'r': 'ruh', 's': 'suh', 't': 'tuh',
            'u': 'uh', 'v': 'vuh', 'w': 'wuh', 'x': 'k-suh', 'y': 'yuh', 'z': 'zuh'
        };
        
        const sound = phonicsMap[letter.toLowerCase()] || letter;
        
        // We speak these phonemes faster (1.5x) so the 'uh' sound at the end 
        // is cut very short, mimicking a pure phoneme.
        this.speak(sound, 1.5); 
    },

    listen: function(onSuccessCallback, onErrorCallback) {
        if (!this.recognition) {
            if (onErrorCallback) onErrorCallback("Speech recognition not supported on this device.");
            return;
        }

        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            if (onSuccessCallback) onSuccessCallback(transcript);
        };

        this.recognition.onerror = (event) => {
            if (onErrorCallback) onErrorCallback(event.error);
        };

        try {
            this.recognition.start();
        } catch (e) {
            if (onErrorCallback) onErrorCallback("Could not start microphone.");
        }
    },
    
    stop: function() {
        if (this.synth.speaking) {
            this.synth.cancel();
        }
        if (this.recognition) {
            this.recognition.stop();
        }
    }
};

speechEngine.init();
