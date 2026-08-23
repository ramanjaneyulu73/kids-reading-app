const exercisesEngine = {
    // 1. Synchronized Story Reader (Highlights words as they are spoken)
    renderSmartReader: function(container, text, grade = 'class2') {
        container.innerHTML = `
            <div class="smart-reader-controls">
                <button onclick="document.getElementById('sr-text').style.fontSize='1.5rem'">A</button>
                <button onclick="document.getElementById('sr-text').style.fontSize='2rem'">A+</button>
                <button onclick="document.getElementById('sr-text').style.fontSize='2.5rem'">A++</button>
                <select id="sr-speed" style="padding:10px; border-radius:10px; font-size:1.1rem; margin-left:10px;">
                    <option value="0.7">Slow 🐢</option>
                    <option value="0.9" selected>Normal 🚶</option>
                    <option value="1.1">Fast 🐇</option>
                </select>
            </div>
            <div id="sr-text" class="smart-reader-text" style="font-size: 2rem; margin-top: 20px; line-height:1.6;"></div>
            <div class="smart-reader-actions" style="margin-top: 30px; display:flex; gap:10px; justify-content:center;">
                <button id="sr-play" class="primary-btn" style="width:auto; padding:15px 40px; border-radius:30px;">▶️ Read To Me</button>
                <button id="sr-stop" class="primary-btn" style="width:auto; padding:15px 40px; border-radius:30px; background:#a4b0be; display:none;">⏹️ Stop</button>
            </div>
            <div id="word-inspector" class="inspector-popup" style="display:none;"></div>
        `;

        const textDiv = document.getElementById('sr-text');
        
        // Split text into words, wrap each in a span for highlighting
        // We use a simple regex to split while keeping punctuation attached to the span
        const words = text.split(/\s+/);
        // Allow apostrophes in the clean word for the inspector (e.g. "don't")
        textDiv.innerHTML = words.map((w, i) => `<span id="word-${i}" class="reader-word" onclick="exercisesEngine.inspectWord('${w.replace(/[^a-zA-Z']/g, '').replace(/'/g, "\\'")}')">${w}</span> `).join('');

        const playBtn = document.getElementById('sr-play');
        const stopBtn = document.getElementById('sr-stop');

        playBtn.onclick = () => {
            const speed = parseFloat(document.getElementById('sr-speed').value);
            playBtn.style.display = 'none';
            stopBtn.style.display = 'block';
            
            // Clear highlights
            document.querySelectorAll('.reader-word').forEach(el => el.classList.remove('highlight'));
            
            // We pass the raw text to TTS. Finding the exact span by charIndex is tricky,
            // so we track word index approximately by spaces.
            let wordIndex = 0;
            
            speechEngine.speak(text, speed, 
                // onBoundary
                (charIndex, charLength) => {
                    // Very simple approximation: count spaces before charIndex to find word index
                    const textUpToChar = text.substring(0, charIndex);
                    const spaces = (textUpToChar.match(/\s+/g) || []).length;
                    
                    document.querySelectorAll('.reader-word').forEach(el => el.classList.remove('highlight'));
                    const wordEl = document.getElementById(`word-${spaces}`);
                    if(wordEl) {
                        wordEl.classList.add('highlight');
                        // Scroll into view if needed
                        wordEl.scrollIntoView({behavior: "smooth", block: "center"});
                    }
                },
                // onEnd
                () => {
                    playBtn.style.display = 'block';
                    stopBtn.style.display = 'none';
                    document.querySelectorAll('.reader-word').forEach(el => el.classList.remove('highlight'));
                    // Reward!
                    soundEffects.playSuccess();
                    if(window.confetti) confetti.fire();
                    storage.addStars(grade, 5);
                }
            );
        };
        
        stopBtn.onclick = () => {
            speechEngine.stop();
            playBtn.style.display = 'block';
            stopBtn.style.display = 'none';
            document.querySelectorAll('.reader-word').forEach(el => el.classList.remove('highlight'));
        };
    },

    inspectWord: function(cleanWord) {
        if(!cleanWord || cleanWord.trim() === '') return;
        speechEngine.speak(cleanWord, 0.8);
        const inspector = document.getElementById('word-inspector');
        inspector.style.display = 'block';
        inspector.innerHTML = `
            <div style="text-align:right;">
                <button onclick="document.getElementById('word-inspector').style.display='none'" style="background:transparent; color:#666; font-size:1.5rem; padding:0; box-shadow:none;">✖</button>
            </div>
            <h3 style="font-size: 2.5rem; color: var(--primary); margin-top:-10px; margin-bottom: 15px;">${cleanWord}</h3>
            <button class="primary-btn" style="margin-bottom:15px;" onclick="speechEngine.speak('${cleanWord}', 0.7)">🔊 Pronounce Slowly</button>
            <div style="background:#f1f2f6; padding:15px; border-radius:12px; margin-bottom:10px;">
                <p style="font-size:1rem; color:#2f3542;"><strong>Fun Fact:</strong> Keep reading to learn what this means!</p>
            </div>
        `;
    },

    // 2. Fluency Ladder (Pyramid Reading)
    renderFluencyLadder: function(container, sentences, grade = 'class1') {
        // Build pyramid HTML
        let html = '<div class="fluency-ladder" style="text-align:center; font-size:2rem; line-height:2;">';
        sentences.forEach((line, i) => {
            html += `<div class="ladder-line" id="line-${i}" style="opacity: 0.3; transition: opacity 0.3s;" onclick="exercisesEngine.readLadderLine('${line}', ${i}, ${sentences.length}, '${grade}')">${line}</div>`;
        });
        html += `</div>
        <p style="text-align:center; margin-top:30px; color:#666;">Tap the first line to start!</p>`;
        
        container.innerHTML = html;
        // Reveal first line
        document.getElementById('line-0').style.opacity = '1';
    },

    readLadderLine: function(text, index, total, grade) {
        // Highlight current
        const current = document.getElementById(`line-${index}`);
        current.style.color = 'var(--primary)';
        current.style.fontWeight = 'bold';
        
        speechEngine.speak(text, 0.9, null, () => {
            current.style.color = 'var(--text-color)';
            current.style.fontWeight = 'normal';
            
            // Unlock next line
            if (index + 1 < total) {
                document.getElementById(`line-${index + 1}`).style.opacity = '1';
                soundEffects.playTick();
            } else {
                // Done!
                soundEffects.playSuccess();
                if(window.confetti) confetti.fire();
                storage.addStars(grade, 3);
            }
        });
    }
};
