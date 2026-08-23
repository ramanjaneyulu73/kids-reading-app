const contentUkg = {

    // ─── MENU ───────────────────────────────────────────────────────────────
    renderMenu: function() {
        const grid = document.getElementById('ukg-exercises');
        grid.innerHTML = `
            <div class="exercise-card ukg" onclick="app.openExercise('Phonics Sounds A-Z', contentUkg.phonics)">
                <div class="exercise-icon" style="font-size:2rem; font-weight:bold;">A-Z</div>
                <div class="exercise-info">
                    <h3>Phonics Sounds</h3>
                    <p>Tap each letter to hear its sound!</p>
                </div>
            </div>

            <div class="exercise-card ukg" onclick="app.openExercise('CVC Word Builder', function(c){ contentUkg.wordBuilder(c, 0); })">
                <div class="exercise-icon" style="font-size:2rem; font-weight:bold;">CVC</div>
                <div class="exercise-info">
                    <h3>CVC Word Builder</h3>
                    <p>Blend cat, dog, sun and more!</p>
                </div>
            </div>

            <div class="exercise-card ukg" onclick="app.openExercise('Heart Words', contentUkg.sightWords)">
                <div class="exercise-icon" style="font-size:2rem;">Sight</div>
                <div class="exercise-info">
                    <h3>Heart Words</h3>
                    <p>Tap to learn tricky sight words!</p>
                </div>
            </div>
        `;
    },

    // ─── PHONICS A-Z ────────────────────────────────────────────────────────
    phonics: function(container) {
        const letters = ['a','b','c','d','e','f','g','h','i','j','k','l','m',
                         'n','o','p','q','r','s','t','u','v','w','x','y','z'];

        let html = `
            <div style="text-align:center; margin-bottom:15px;">
                <button class="primary-btn" id="run-test-suite"
                    style="background:#00b894; box-shadow:0 4px 0 #00cec9;">
                    Run Test: Hear All Sounds (A to Z)
                </button>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(60px,1fr));
                        gap:8px; width:100%;">
        `;

        letters.forEach(l => {
            html += `
                <button id="pb-${l}"
                    style="font-size:1.8rem; padding:0; aspect-ratio:1/1;
                           display:flex; align-items:center; justify-content:center;
                           background:white; color:#FF6B6B;
                           border:3px solid #FF6B6B; border-radius:12px;
                           width:100%; box-sizing:border-box;
                           transition:transform .2s, background .2s;"
                    onclick="speechEngine.speakPhoneme('${l}')">
                    ${l.toUpperCase()}
                </button>`;
        });
        html += `</div>`;
        container.innerHTML = html;

        // ── Automated Test Suite ──
        document.getElementById('run-test-suite').addEventListener('click', function() {
            this.disabled = true;
            this.innerText = 'Playing... please listen';
            let i = 0;
            const next = () => {
                if (i >= letters.length) {
                    this.disabled = false;
                    this.innerText = 'Run Test: Hear All Sounds (A to Z)';
                    return;
                }
                const l = letters[i];
                const btn = document.getElementById('pb-' + l);
                btn.style.background = '#FFE66D';
                btn.style.transform  = 'scale(1.15)';
                speechEngine.speakPhoneme(l);
                setTimeout(() => { btn.style.background = 'white'; btn.style.transform = 'scale(1)'; }, 900);
                i++;
                setTimeout(next, 1300);
            };
            next();
        });
    },

    // ─── CVC WORD BUILDER ───────────────────────────────────────────────────
    wordBuilder: function(container, index) {
        const words = [
            // Short A words
            { letters: ['c','a','t'], word: 'cat',  hint: 'A furry pet that says meow!' },
            { letters: ['h','a','t'], word: 'hat',  hint: 'You wear it on your head!' },
            { letters: ['b','a','t'], word: 'bat',  hint: 'You hit a ball with it!' },
            { letters: ['m','a','p'], word: 'map',  hint: 'It shows you where to go!' },
            { letters: ['b','a','g'], word: 'bag',  hint: 'You carry books in it!' },
            { letters: ['r','a','t'], word: 'rat',  hint: 'A small animal with a long tail!' },
            { letters: ['f','a','n'], word: 'fan',  hint: 'It keeps you cool!' },
            { letters: ['c','a','n'], word: 'can',  hint: 'A tin container!' },
            // Short I words
            { letters: ['p','i','g'], word: 'pig',  hint: 'It goes oink!' },
            { letters: ['b','i','g'], word: 'big',  hint: 'The opposite of small!' },
            { letters: ['s','i','t'], word: 'sit',  hint: 'What you do on a chair!' },
            { letters: ['h','i','t'], word: 'hit',  hint: 'To strike something!' },
            { letters: ['d','i','g'], word: 'dig',  hint: 'To make a hole in the ground!' },
            { letters: ['l','i','p'], word: 'lip',  hint: 'Part of your mouth!' },
            // Short O words
            { letters: ['d','o','g'], word: 'dog',  hint: 'A loyal friend!' },
            { letters: ['l','o','g'], word: 'log',  hint: 'A piece of wood!' },
            { letters: ['p','o','t'], word: 'pot',  hint: 'You cook food in it!' },
            { letters: ['d','o','t'], word: 'dot',  hint: 'A small round spot!' },
            { letters: ['m','o','p'], word: 'mop',  hint: 'Used to clean the floor!' },
            { letters: ['f','o','x'], word: 'fox',  hint: 'A clever orange animal!' },
            // Short U words
            { letters: ['s','u','n'], word: 'sun',  hint: 'It shines in the sky!' },
            { letters: ['b','u','s'], word: 'bus',  hint: 'You ride to school in it!' },
            { letters: ['c','u','p'], word: 'cup',  hint: 'You drink from it!' },
            { letters: ['r','u','g'], word: 'rug',  hint: 'A carpet on the floor!' },
            { letters: ['m','u','g'], word: 'mug',  hint: 'A big cup for tea!' },
            { letters: ['b','u','d'], word: 'bud',  hint: 'A flower about to bloom!' },
            // Short E words
            { letters: ['h','e','n'], word: 'hen',  hint: 'A mother chicken!' },
            { letters: ['b','e','d'], word: 'bed',  hint: 'You sleep on it!' },
            { letters: ['r','e','d'], word: 'red',  hint: 'The colour of an apple!' },
            { letters: ['l','e','g'], word: 'leg',  hint: 'You walk with it!' }
        ];

        // All done screen
        if (index >= words.length) {
            container.innerHTML = `
                <div style="text-align:center; margin-top:60px;">
                    <div style="font-size:4rem;">🎉</div>
                    <h2 style="color:#FF6B6B; margin:15px 0;">You built all the words!</h2>
                    <p style="font-size:1.3rem; color:#636e72;">Great blending work!</p>
                    <button class="primary-btn" style="margin-top:25px;"
                        onclick="app.backToGrade()">Back to Menu</button>
                </div>`;
            soundEffects.playSuccess();
            if (window.confetti) confetti.fire();
            return;
        }

        const { letters, word, hint } = words[index];
        const [l1, l2, l3] = letters;

        container.innerHTML = `
            <div style="text-align:center; width:100%; padding:10px 0;">

                <!-- Progress -->
                <p style="font-size:1rem; color:#636e72; margin-bottom:10px;">
                    Word ${index + 1} of ${words.length}
                </p>

                <!-- Letter tiles -->
                <div style="display:flex; justify-content:center; gap:12px; margin-bottom:25px;">
                    <button onclick="speechEngine.speakPhoneme('${l1}')"
                        style="font-size:3rem; width:80px; height:80px; background:white;
                               color:#FF6B6B; border:4px solid #FF6B6B; border-radius:15px;
                               box-shadow:0 4px 0 #d63031; cursor:pointer;">
                        ${l1.toUpperCase()}
                    </button>
                    <button onclick="speechEngine.speakPhoneme('${l2}')"
                        style="font-size:3rem; width:80px; height:80px; background:white;
                               color:#6c5ce7; border:4px solid #6c5ce7; border-radius:15px;
                               box-shadow:0 4px 0 #a29bfe; cursor:pointer;">
                        ${l2.toUpperCase()}
                    </button>
                    <button onclick="speechEngine.speakPhoneme('${l3}')"
                        style="font-size:3rem; width:80px; height:80px; background:white;
                               color:#00b894; border:4px solid #00b894; border-radius:15px;
                               box-shadow:0 4px 0 #55efc4; cursor:pointer;">
                        ${l3.toUpperCase()}
                    </button>
                </div>

                <p style="font-size:1rem; color:#b2bec3; margin-bottom:20px;">
                    Tap each letter to hear its sound, then blend!
                </p>

                <!-- Blend button -->
                <button id="blend-btn" class="primary-btn"
                    style="font-size:1.3rem; padding:15px 30px;"
                    onclick="
                        document.getElementById('blend-btn').disabled = true;
                        speechEngine.speakPhoneme('${l1}');
                        setTimeout(function(){ speechEngine.speakPhoneme('${l2}'); }, 800);
                        setTimeout(function(){ speechEngine.speakPhoneme('${l3}'); }, 1600);
                        setTimeout(function(){ speechEngine.speak('${word}'); }, 2400);
                        setTimeout(function(){
                            soundEffects.playSuccess();
                            storage.addStars('ukg', 1);
                            if(window.confetti) confetti.fire();
                            document.getElementById('word-result').style.display = 'block';
                        }, 3200);
                    ">
                    Blend It!
                </button>

                <!-- Result panel (hidden until blended) -->
                <div id="word-result" style="display:none; margin-top:25px;
                     background:white; border-radius:15px; padding:20px;
                     box-shadow:0 4px 0 #ddd;">
                    <p style="font-size:2.5rem; font-weight:bold; color:#FF6B6B;">${word}</p>
                    <p style="font-size:1.1rem; color:#636e72;">${hint}</p>
                    <button class="primary-btn"
                        style="margin-top:15px; background:#00b894; box-shadow:0 4px 0 #00cec9;"
                        onclick="contentUkg.wordBuilder(document.getElementById('exercise-content'), ${index + 1})">
                        Next Word
                    </button>
                </div>
            </div>
        `;
    },

    // ─── SIGHT WORDS (HEART WORDS) ──────────────────────────────────────────
    sightWords: function(container) {
        // Dolch Pre-Primer + Primer + CBSE UKG Level sight words
        const words = [
            // Pre-Primer Dolch
            { word: 'a',     sentence: 'I have a pen.' },
            { word: 'and',   sentence: 'Cats and dogs are pets.' },
            { word: 'the',   sentence: 'The sun is bright.' },
            { word: 'I',     sentence: 'I am happy today.' },
            { word: 'is',    sentence: 'This is my bag.' },
            { word: 'it',    sentence: 'It is a red ball.' },
            { word: 'in',    sentence: 'The cat is in the box.' },
            { word: 'can',   sentence: 'I can run fast!' },
            { word: 'we',    sentence: 'We go to school.' },
            { word: 'my',    sentence: 'This is my book.' },
            { word: 'go',    sentence: 'Go to bed now!' },
            { word: 'to',    sentence: 'I go to school.' },
            { word: 'see',   sentence: 'I can see a bird.' },
            { word: 'me',    sentence: 'Give it to me.' },
            { word: 'up',    sentence: 'Look up at the sky.' },
            { word: 'do',    sentence: 'Do your homework.' },
            { word: 'at',    sentence: 'Look at the cat.' },
            { word: 'he',    sentence: 'He is my friend.' },
            { word: 'she',   sentence: 'She has a red bag.' },
            { word: 'am',    sentence: 'I am a student.' },
            // Primer Dolch
            { word: 'are',   sentence: 'We are friends.' },
            { word: 'but',   sentence: 'I want to play but I must study.' },
            { word: 'did',   sentence: 'Did you eat lunch?' },
            { word: 'for',   sentence: 'This gift is for you.' },
            { word: 'get',   sentence: 'Get your books ready.' },
            { word: 'had',   sentence: 'She had a mango.' },
            { word: 'has',   sentence: 'He has a blue pen.' },
            { word: 'her',   sentence: 'That is her bag.' },
            { word: 'him',   sentence: 'Give it to him.' },
            { word: 'his',   sentence: 'That is his hat.' },
            { word: 'not',   sentence: 'I am not tired.' },
            { word: 'on',    sentence: 'The book is on the table.' },
            { word: 'our',   sentence: 'This is our school.' },
            { word: 'out',   sentence: 'Come out and play.' },
            { word: 'put',   sentence: 'Put the bag down.' },
            { word: 'run',   sentence: 'We run in the park.' },
            { word: 'said',  sentence: 'She said hello to me.' },
            { word: 'so',    sentence: 'I was tired, so I slept.' },
            { word: 'was',   sentence: 'It was a sunny day.' },
            { word: 'you',   sentence: 'You are very smart!' }
        ];

        let html = `
            <p style="text-align:center; font-size:1rem; color:#636e72; margin-bottom:15px;">
                Tap a word to hear it and see it in a sentence!
            </p>
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:12px; width:100%;">
        `;

        words.forEach(({ word, sentence }) => {
            html += `
                <button
                    style="font-size:1.8rem; font-weight:bold; padding:18px 10px;
                           background:white; color:#d63031;
                           border:4px solid #ff7675; border-radius:15px;
                           box-shadow:0 4px 0 #d63031; cursor:pointer;
                           width:100%; text-align:center;"
                    onclick="
                        speechEngine.speak('${word}', 0.8);
                        soundEffects.playTick();
                        document.getElementById('sight-sentence').innerText = '${sentence}';
                        document.getElementById('sight-sentence').style.display = 'block';
                        setTimeout(function(){ speechEngine.speak('${sentence}', 0.9); }, 800);
                    ">
                    ${word}
                </button>`;
        });

        html += `
            </div>
            <div id="sight-sentence"
                 style="display:none; margin-top:20px; padding:15px 20px;
                        background:white; border-radius:15px;
                        font-size:1.4rem; font-weight:bold; color:#2d3436;
                        text-align:center; box-shadow:0 4px 0 #ddd; line-height:1.8;">
            </div>`;

        container.innerHTML = html;
    }

};
