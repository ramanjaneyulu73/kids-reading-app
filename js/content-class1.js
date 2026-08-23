const contentClass1 = {

    // ─── MENU ────────────────────────────────────────────────────────────────
    renderMenu: function() {
        const grid = document.getElementById('class1-exercises');
        grid.innerHTML = `
            <div class="exercise-card class1" onclick="app.openExercise('Fluency Pyramids', function(c){ contentClass1.fluencyMenu(c); })">
                <div class="exercise-icon" style="font-size:2rem;">📐</div>
                <div class="exercise-info"><h3>Fluency Pyramids</h3><p>6 pyramids — build reading speed!</p></div>
            </div>

            <div class="exercise-card class1" onclick="app.openExercise('Sentence Train', function(c){ contentClass1.trainMenu(c); })">
                <div class="exercise-icon" style="font-size:2rem;">🚂</div>
                <div class="exercise-info"><h3>Sentence Train</h3><p>8 puzzles — build sentences!</p></div>
            </div>

            <div class="exercise-card class1" onclick="app.openExercise('Word Family', function(c){ contentClass1.wordFamily(c, 0); })">
                <div class="exercise-icon" style="font-size:2rem;">👨‍👩‍👧</div>
                <div class="exercise-info"><h3>Word Families</h3><p>-at, -an, -ig, -og words!</p></div>
            </div>

            <div class="exercise-card class1" onclick="app.openExercise('Sight Word Reader', function(c){ contentClass1.sightReader(c); })">
                <div class="exercise-icon" style="font-size:2rem;">👁️</div>
                <div class="exercise-info"><h3>Sight Word Reader</h3><p>Read sentences with sight words!</p></div>
            </div>
        `;
    },

    // ─── FLUENCY PYRAMIDS ─────────────────────────────────────────────────────
    fluencyMenu: function(container) {
        const pyramids = [
            { title: 'The Brown Puppy',   lines: ['I','I see','I see a','I see a brown','I see a brown puppy!'] },
            { title: 'The Big Red Bus',   lines: ['The','The big','The big red','The big red bus','The big red bus stopped here.'] },
            { title: 'My Little Cat',     lines: ['My','My little','My little cat','My little cat sits','My little cat sits on the mat.'] },
            { title: 'We Go to School',   lines: ['We','We go','We go to','We go to school','We go to school every day.'] },
            { title: 'The Blue Sky',      lines: ['Look','Look up','Look up at','Look up at the','Look up at the blue sky!'] },
            { title: 'A Big Mango Tree',  lines: ['There','There is','There is a','There is a big','There is a big mango tree.'] },
        ];

        let html = `<p style="text-align:center;color:#636e72;margin-bottom:15px;">Choose a pyramid to read!</p>
                    <div style="display:flex;flex-direction:column;gap:10px;width:100%;">`;
        pyramids.forEach((p, i) => {
            html += `<button onclick="contentClass1.showPyramid(${i})"
                style="background:white;color:#6c5ce7;border:3px solid #6c5ce7;
                       border-radius:12px;padding:15px;font-size:1.1rem;text-align:left;">
                📐 Pyramid ${i+1}: ${p.title}
            </button>`;
        });
        html += `</div>`;
        container.innerHTML = html;
        contentClass1._pyramids = pyramids;
    },

    showPyramid: function(index) {
        const container = document.getElementById('exercise-content');
        exercisesEngine.renderFluencyLadder(container, contentClass1._pyramids[index].lines, 'class1');
    },

    // ─── SENTENCE TRAIN ───────────────────────────────────────────────────────
    trainMenu: function(container) {
        const trains = [
            { words: ['Rohit', 'likes', 'apples.'],           correct: 'Rohit likes apples.' },
            { words: ['The', 'cat', 'is', 'sleeping.'],       correct: 'The cat is sleeping.' },
            { words: ['She', 'has', 'a', 'red', 'bag.'],      correct: 'She has a red bag.' },
            { words: ['We', 'go', 'to', 'school', 'daily.'], correct: 'We go to school daily.' },
            { words: ['The', 'dog', 'ran', 'fast.'],          correct: 'The dog ran fast.' },
            { words: ['I', 'can', 'see', 'the', 'sun.'],     correct: 'I can see the sun.' },
            { words: ['My', 'mother', 'is', 'kind.'],         correct: 'My mother is kind.' },
            { words: ['Birds', 'can', 'fly', 'high.'],        correct: 'Birds can fly high.' },
        ];
        contentClass1._trains = trains;

        let html = `<p style="text-align:center;color:#636e72;margin-bottom:15px;">Choose a sentence to build!</p>
                    <div style="display:flex;flex-direction:column;gap:10px;width:100%;">`;
        trains.forEach((t, i) => {
            html += `<button onclick="contentClass1.showTrain(${i})"
                style="background:white;color:#e17055;border:3px solid #e17055;
                       border-radius:12px;padding:15px;font-size:1.1rem;text-align:left;">
                🚂 Train ${i+1}: "${t.correct}"
            </button>`;
        });
        html += `</div>`;
        container.innerHTML = html;
    },

    showTrain: function(index) {
        const train = contentClass1._trains[index];
        const container = document.getElementById('exercise-content');
        let buttonsHtml = '';
        // Shuffle words for the puzzle
        const shuffled = [...train.words].sort(() => Math.random() - 0.5);
        shuffled.forEach(word => {
            buttonsHtml += `<button style="background:white;color:#2d3436;font-size:1.1rem;
                            padding:10px 18px;border:2px solid #b2bec3;border-radius:10px;"
                            onclick="speechEngine.speak('${word}')">${word}</button>`;
        });

        container.innerHTML = `
            <div style="text-align:center;width:100%;padding:10px 0;">
                <p style="font-size:1rem;color:#636e72;margin-bottom:15px;">
                    Tap each word to hear it. Then tap <strong>Check</strong> to hear the correct sentence!
                </p>
                <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin-bottom:25px;">
                    ${buttonsHtml}
                </div>
                <button class="primary-btn" onclick="
                    speechEngine.speak('${train.correct}');
                    soundEffects.playSuccess();
                    storage.addStars('class1', 2);
                    if(window.confetti) confetti.fire();
                    document.getElementById('train-answer').style.display='block';
                ">Check Answer</button>
                <div id="train-answer" style="display:none;margin-top:20px;padding:15px;
                     background:white;border-radius:15px;box-shadow:0 4px 0 #ddd;">
                    <p style="font-size:1.4rem;color:#00b894;font-weight:bold;">${train.correct}</p>
                    <button class="primary-btn" style="margin-top:10px;background:#6c5ce7;box-shadow:0 4px 0 #a29bfe;"
                        onclick="contentClass1.trainMenu(document.getElementById('exercise-content'))">
                        Next Sentence
                    </button>
                </div>
            </div>
        `;
    },

    // ─── WORD FAMILIES ────────────────────────────────────────────────────────
    wordFamily: function(container, index) {
        const families = [
            { family: '-at', words: ['cat','bat','hat','mat','rat','sat','fat','pat'], example: 'The fat cat sat on the mat.' },
            { family: '-an', words: ['can','fan','man','pan','ran','tan','ban','van'], example: 'The man ran to the van.' },
            { family: '-ig', words: ['big','dig','fig','jig','pig','rig','wig'],      example: 'The big pig digs in the mud.' },
            { family: '-og', words: ['dog','fog','hog','jog','log','bog'],            example: 'The dog jogs on the log.' },
            { family: '-it', words: ['bit','fit','hit','kit','pit','sit','wit'],      example: 'Sit in the pit and hit it.' },
            { family: '-en', words: ['den','hen','men','pen','ten','yen'],            example: 'Ten hens live in the den.' },
        ];

        if (index >= families.length) {
            container.innerHTML = `
                <div style="text-align:center;margin-top:60px;">
                    <div style="font-size:3rem;">🎉</div>
                    <h2 style="color:#6c5ce7;">All word families done!</h2>
                    <button class="primary-btn" style="margin-top:20px;" onclick="app.backToGrade()">Back to Menu</button>
                </div>`;
            if(window.confetti) confetti.fire();
            return;
        }

        const { family, words, example } = families[index];
        let wordsHtml = words.map(w =>
            `<button onclick="speechEngine.speak('${w}', 0.8)"
                style="font-size:1.5rem;font-weight:bold;padding:12px;background:white;
                       color:#6c5ce7;border:3px solid #6c5ce7;border-radius:12px;
                       min-width:70px;">${w}</button>`
        ).join('');

        container.innerHTML = `
            <div style="text-align:center;width:100%;padding:10px 0;">
                <p style="font-size:1rem;color:#636e72;">Family ${index+1} of ${families.length}</p>
                <h2 style="color:#6c5ce7;font-size:3rem;margin:10px 0;">${family}</h2>
                <p style="font-size:1rem;color:#b2bec3;margin-bottom:15px;">Tap each word to hear it!</p>
                <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:20px;">
                    ${wordsHtml}
                </div>
                <button class="primary-btn" onclick="speechEngine.speak('${example}', 0.9)">
                    Hear Example Sentence
                </button>
                <div style="margin-top:15px;padding:12px;background:white;border-radius:12px;
                            box-shadow:0 4px 0 #ddd;font-size:1.2rem;color:#2d3436;">
                    "${example}"
                </div>
                <button class="primary-btn" style="margin-top:20px;background:#00b894;box-shadow:0 4px 0 #00cec9;"
                    onclick="contentClass1.wordFamily(document.getElementById('exercise-content'), ${index+1})">
                    Next Family
                </button>
            </div>
        `;
    },

    // ─── SIGHT WORD READER ────────────────────────────────────────────────────
    sightReader: function(container) {
        const sentences = [
            'I am a good boy.',
            'She is my friend.',
            'We go to school.',
            'He can run fast.',
            'The dog is big.',
            'My bag is red.',
            'Look at the bird!',
            'I like to eat rice.',
            'She can see the sun.',
            'We are very happy.',
            'Put the book on the table.',
            'Did you see my pen?',
        ];

        let html = `
            <p style="text-align:center;color:#636e72;margin-bottom:15px;font-size:1rem;">
                Tap any sentence to hear it read aloud. Read along with the voice!
            </p>
            <div style="display:flex;flex-direction:column;gap:10px;width:100%;">
        `;
        sentences.forEach((s, i) => {
            html += `
                <button onclick="speechEngine.speak('${s}', 0.85); soundEffects.playTick();"
                    style="background:white;color:#2d3436;border:2px solid #b2bec3;
                           border-radius:12px;padding:15px 18px;font-size:1.2rem;
                           text-align:left;line-height:1.6;">
                    ${i+1}. ${s}
                </button>`;
        });
        html += `</div>`;
        container.innerHTML = html;
    }
};
