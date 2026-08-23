const contentClass2 = {

    // ─── MENU ────────────────────────────────────────────────────────────────
    renderMenu: function() {
        const grid = document.getElementById('class2-exercises');
        grid.innerHTML = `
            <div class="exercise-card class2"
                onclick="app.openExercise('Smart Story Reader', function(c){ contentClass2.storyMenu(c); })">
                <div class="exercise-icon" style="font-size:2rem;">📖</div>
                <div class="exercise-info">
                    <h3>Smart Story Reader</h3>
                    <p>10 CBSE stories with live audio!</p>
                </div>
            </div>

            <div class="exercise-card class2"
                onclick="app.openExercise('Comprehension Quizzes', function(c){ contentClass2.quizMenu(c); })">
                <div class="exercise-icon" style="font-size:2rem;">❓</div>
                <div class="exercise-info">
                    <h3>Comprehension Quizzes</h3>
                    <p>30+ questions across 10 stories!</p>
                </div>
            </div>

            <div class="exercise-card class2"
                onclick="app.openExercise('Fill in the Blank', function(c){ contentClass2.fillBlank(c, 0); })">
                <div class="exercise-icon" style="font-size:2rem;">✏️</div>
                <div class="exercise-info">
                    <h3>Fill in the Blank</h3>
                    <p>20 sentences — choose the right word!</p>
                </div>
            </div>

            <div class="exercise-card class2"
                onclick="app.openExercise('Rhyme Time', function(c){ contentClass2.rhymeTime(c, 0); })">
                <div class="exercise-icon" style="font-size:2rem;">🎵</div>
                <div class="exercise-info">
                    <h3>Rhyme Time</h3>
                    <p>8 rounds of rhyming fun!</p>
                </div>
            </div>

            <div class="exercise-card class2"
                onclick="app.openExercise('Poem Corner', function(c){ contentClass2.poemMenu(c); })">
                <div class="exercise-icon" style="font-size:2rem;">🎤</div>
                <div class="exercise-info">
                    <h3>Poem Corner</h3>
                    <p>Read &amp; listen to CBSE poems!</p>
                </div>
            </div>
        `;
    },

    // ─────────────────────────────────────────────────────────────────────────
    // STORIES
    // ─────────────────────────────────────────────────────────────────────────
    _stories: [
        {
            title: 'The Thirsty Crow',
            text:  'Once upon a time, there was a very thirsty crow. He flew all over the fields looking for water. Finally, he saw a pot near a house. He flew down and looked inside. The water was there, but it was too low for him to reach. The clever crow had an idea. He picked up small pebbles one by one and dropped them into the pot. The water rose higher and higher. At last, the crow drank the cool water and flew away happily. Where there is a will, there is a way.'
        },
        {
            title: 'The Lion and the Mouse',
            text:  'A lion was sleeping under a big tree. A small mouse ran over his body by mistake. The lion woke up and caught the mouse. Please let me go, said the mouse. I will help you one day. The lion laughed, but let him go. A few days later, the lion was caught in a hunter\'s net. He roared loudly with pain. The little mouse heard him and came running. The mouse chewed through the ropes with his sharp teeth and the lion was free. Never make fun of anyone. Even the smallest friend can help in a big way.'
        },
        {
            title: 'The Hare and the Tortoise',
            text:  'Once there was a hare who was very proud of his speed. He often made fun of a tortoise for walking slowly. One day the tortoise challenged him to a race. Everyone came to watch. The race began and the hare ran very fast and went far ahead of the tortoise. He thought he had so much time left that he sat under a tree and fell asleep. The tortoise kept walking slowly and steadily without stopping. He passed the sleeping hare and reached the finishing line first. The hare woke up and ran very fast, but it was too late. Slow and steady wins the race.'
        },
        {
            title: 'The Ant and the Grasshopper',
            text:  'One summer, a grasshopper was hopping around, singing and dancing all day long. An ant passed by, carrying a large grain of corn to her nest. Why not come and play with me instead of working so hard, asked the grasshopper. I am storing food for the winter, said the ant. You should do the same. The grasshopper laughed and walked away. When winter came, the grasshopper had no food and was cold and hungry. He went to the ant and begged for food. The ant said, You danced in summer, now dance in winter! She shared a little food but the grasshopper had learned his lesson. Always prepare for the future.'
        },
        {
            title: 'The Golden Egg',
            text:  'Once a farmer had a wonderful goose. Every morning the goose laid one golden egg. The farmer sold the golden eggs and became rich. But slowly he became very greedy. He thought that the goose must have many golden eggs inside. One day he decided to cut the goose open to get all the eggs at once. He did it, but there were no golden eggs inside. The goose was dead. The farmer cried. He had lost everything because of his greed. Greed destroys what we already have. Be grateful and patient for what you have.'
        },
        {
            title: 'Wind and Sun',
            text:  'The wind and the sun were arguing about who was stronger. They saw a traveller walking on a road wearing a warm coat. The wind said, I will make him take off his coat first. The wind blew hard, and the traveller held his coat tightly. The wind blew harder but the man wrapped his coat around himself even more. The wind gave up. Now the sun tried. The sun shone warmly and gently. The traveller felt warm and comfortable. Soon he removed his coat himself. Gentleness and warmth are more powerful than force and anger.'
        },
        {
            title: 'The Greedy Dog',
            text:  'Once there was a dog who found a bone. He was very happy and ran to a quiet place to eat it. On the way he crossed a small bridge over a river. He looked down into the river and saw another dog with a bone. He did not know that it was only his own reflection in the water. He wanted that bone too. He barked at the dog in the water. As soon as he opened his mouth, his bone fell into the river and was lost. Greed makes you lose what you already have.'
        },
        {
            title: 'The Milkmaid and Her Pail',
            text:  'A milkmaid was walking to market carrying a pail of milk on her head. As she walked she began to think about what she would buy with the money she earned. I will buy some eggs. The eggs will hatch into chickens. I will sell the chickens and buy a beautiful dress. When I wear the dress to the fair, all the boys will look at me. I will toss my head to show I do not care about them. She tossed her head and the pail fell. All the milk spilled on the ground. Do not count your chickens before they hatch.'
        },
        {
            title: 'The Honest Woodcutter',
            text:  'A woodcutter was cutting wood near a river. His axe slipped from his hands and fell into the deep river. He sat down and cried. Suddenly a fairy appeared and asked why he was crying. He explained that he had lost his axe. The fairy dived into the river and brought out a golden axe. Is this your axe? she asked. No, said the woodcutter honestly. The fairy then brought a silver axe. No, that is not mine either, he said. The fairy then brought his old iron axe. Yes! That is my axe! he said happily. The fairy was very pleased with his honesty and gave him all three axes. Honesty is always rewarded.'
        },
        {
            title: 'The Fox and the Grapes',
            text:  'One hot day a fox was very hungry. He walked through the forest looking for food. He came to a vineyard where he saw big bunches of grapes hanging high on the vine. The grapes looked juicy and delicious. The fox jumped to reach the grapes, but he could not. He tried again and again. Each time he failed. Finally, he sat down and looked at the grapes. He said, Those grapes are sour anyway. I do not want them. He walked away with his nose in the air. When we cannot get something we want, we pretend we did not want it in the first place. This is called sour grapes.'
        },
    ],

    storyMenu: function(container) {
        let html = `
            <p style="text-align:center;color:#636e72;margin-bottom:15px;font-size:1rem;">
                Tap a story. Words are highlighted as they are read aloud!
            </p>
            <div style="display:flex;flex-direction:column;gap:10px;width:100%;">`;

        contentClass2._stories.forEach((s, i) => {
            html += `
                <button onclick="contentClass2.showStory(${i})"
                    style="background:white;color:#00b894;border:3px solid #00b894;
                           border-radius:12px;padding:15px;font-size:1.05rem;
                           text-align:left;line-height:1.4;">
                    📖 Story ${i+1}: <strong>${s.title}</strong>
                </button>`;
        });
        html += `</div>`;
        container.innerHTML = html;
    },

    showStory: function(index) {
        const container = document.getElementById('exercise-content');
        exercisesEngine.renderSmartReader(container, contentClass2._stories[index].text, 'class2');
    },

    // ─────────────────────────────────────────────────────────────────────────
    // COMPREHENSION QUIZZES (3 per story = 30 questions)
    // ─────────────────────────────────────────────────────────────────────────
    _quizzes: [
        { story: 'The Thirsty Crow', questions: [
            { q: 'Why was the crow looking for water?',           options: ['He was lost','He was thirsty','He was hungry','He was bored'],              correct: 1 },
            { q: 'What did the crow drop into the pot?',          options: ['Stones','Sand','Pebbles','Twigs'],                                          correct: 2 },
            { q: 'What happened when the crow added pebbles?',    options: ['Pot broke','Water spilled','Water rose up','Nothing'],                      correct: 2 },
        ]},
        { story: 'The Lion and the Mouse', questions: [
            { q: 'Where was the lion when the mouse ran over him?', options: ['In a river','Under a tree sleeping','In a cave','In a field'],            correct: 1 },
            { q: 'What did the mouse use to free the lion?',        options: ['His claws','Sharp teeth','A knife','A stone'],                            correct: 1 },
            { q: 'What is the moral of the story?',                 options: ['Lions are kind','Speed is everything','Even small friends can help','Mice are brave'], correct: 2 },
        ]},
        { story: 'The Hare and the Tortoise', questions: [
            { q: 'Why was the hare proud?',                        options: ['He was strong','He was fast','He was big','He was smart'],                 correct: 1 },
            { q: 'What did the hare do during the race?',          options: ['Stopped to eat','Got hurt','Fell asleep under a tree','Went the wrong way'], correct: 2 },
            { q: 'What is the moral of the story?',                options: ['Hares always win','Speed beats everything','Slow and steady wins the race','Tortoises are smarter'], correct: 2 },
        ]},
        { story: 'The Ant and the Grasshopper', questions: [
            { q: 'What was the grasshopper doing in summer?',      options: ['Collecting food','Sleeping','Dancing and singing','Helping the ant'],      correct: 2 },
            { q: 'What did the ant do in summer?',                 options: ['Played all day','Stored food for winter','Went on a trip','Slept all day'], correct: 1 },
            { q: 'What is the moral of the story?',                options: ['Summer is fun','Always prepare for the future','Ants are selfish','Grasshoppers should dance'], correct: 1 },
        ]},
        { story: 'The Golden Egg', questions: [
            { q: 'What did the goose lay every morning?',          options: ['Silver coins','A golden egg','Diamond rings','Nothing'],                   correct: 1 },
            { q: 'Why did the farmer cut open the goose?',         options: ['It was ill','He was greedy','It bit him','He was angry'],                  correct: 1 },
            { q: 'What happened to the farmer in the end?',        options: ['He became richer','He found more eggs','He lost everything','He found another goose'], correct: 2 },
        ]},
        { story: 'Wind and Sun', questions: [
            { q: 'What were the Wind and Sun arguing about?',      options: ['Who was hotter','Who was stronger','Who was faster','Who was bigger'],     correct: 1 },
            { q: 'What happened when the wind blew hard?',         options: ['Man took coat off','Man held coat tighter','Man ran away','Man fell down'], correct: 1 },
            { q: 'What is the moral of the story?',                options: ['Wind is useless','Force is best','Gentleness is stronger than force','Sun always wins'], correct: 2 },
        ]},
        { story: 'The Greedy Dog', questions: [
            { q: 'What did the dog find?',                         options: ['A fish','A biscuit','A bone','A piece of meat'],                           correct: 2 },
            { q: 'What did the dog see in the river?',             options: ['A fish','Another dog','His reflection','A stone'],                         correct: 2 },
            { q: 'What happened when the dog barked at the water?',options: ['He got another bone','His bone fell in','He fell in the river','He got scared'], correct: 1 },
        ]},
        { story: 'The Milkmaid and Her Pail', questions: [
            { q: 'What was the milkmaid carrying?',                options: ['A basket of fruit','A pail of milk','A pot of water','A bag of eggs'],     correct: 1 },
            { q: 'What was she dreaming of buying first?',         options: ['A dress','Some chickens','Some eggs','Gold jewellery'],                     correct: 2 },
            { q: 'What happened to the milk?',                     options: ['She sold it','She drank it','It all spilled','She gave it away'],           correct: 2 },
        ]},
        { story: 'The Honest Woodcutter', questions: [
            { q: 'What did the woodcutter lose?',                  options: ['His saw','His knife','His axe','His bag'],                                  correct: 2 },
            { q: 'What did the fairy bring first?',                options: ['Iron axe','Silver axe','Golden axe','Wooden axe'],                          correct: 2 },
            { q: 'Why did the fairy give him all three axes?',     options: ['He worked hard','He was clever','He was honest','He was polite'],           correct: 2 },
        ]},
        { story: 'The Fox and the Grapes', questions: [
            { q: 'What was the fox looking for?',                  options: ['Water','Food','Shade','A friend'],                                          correct: 1 },
            { q: 'Why could the fox not get the grapes?',          options: ['They were locked','They were too high','It was raining','He was scared'],  correct: 1 },
            { q: 'What did the fox say about the grapes he could not reach?', options: ['They are beautiful','I will come back','Those grapes are sour anyway','I do not like grapes'], correct: 2 },
        ]},
    ],

    quizMenu: function(container) {
        let html = `
            <p style="text-align:center;color:#636e72;margin-bottom:15px;font-size:1rem;">
                Read the story first, then take the quiz!
            </p>
            <div style="display:flex;flex-direction:column;gap:10px;width:100%;">`;
        contentClass2._quizzes.forEach((q, i) => {
            html += `
                <button onclick="contentClass2.showQuiz(${i}, 0)"
                    style="background:white;color:#e17055;border:3px solid #e17055;
                           border-radius:12px;padding:15px;font-size:1.05rem;text-align:left;">
                    ❓ Quiz ${i+1}: <strong>${q.story}</strong>
                    <span style="font-size:0.85rem;color:#b2bec3;"> (${q.questions.length} questions)</span>
                </button>`;
        });
        html += `</div>`;
        container.innerHTML = html;
    },

    showQuiz: function(storyIndex, qIndex) {
        const quiz  = contentClass2._quizzes[storyIndex];
        const container = document.getElementById('exercise-content');

        if (qIndex >= quiz.questions.length) {
            container.innerHTML = `
                <div style="text-align:center;margin-top:50px;">
                    <div style="font-size:3.5rem;">🏆</div>
                    <h2 style="color:#e17055;margin:15px 0;">Quiz Complete!</h2>
                    <p style="font-size:1.1rem;color:#636e72;">Excellent comprehension!</p>
                    <button class="primary-btn" style="margin-top:25px;"
                        onclick="contentClass2.quizMenu(document.getElementById('exercise-content'))">
                        Try Another Quiz
                    </button>
                </div>`;
            if(window.confetti) confetti.fire();
            soundEffects.playSuccess();
            return;
        }

        const { q, options, correct } = quiz.questions[qIndex];
        const optHtml = options.map((opt, i) => {
            const isRight = (i === correct);
            return `<button
                style="background:#f8f9fa;color:#2d3436;border:2px solid #dfe6e9;
                       font-size:1.05rem;text-align:left;padding:15px 18px;
                       border-radius:10px;line-height:1.4;"
                onclick="
                    this.style.background='${isRight ? '#55efc4' : '#fab1a0'}';
                    this.style.borderColor='${isRight ? '#00b894' : '#e17055'}';
                    ${isRight
                        ? `soundEffects.playSuccess();storage.addStars('class2',3);
                           if(window.confetti)confetti.fire();
                           setTimeout(function(){contentClass2.showQuiz(${storyIndex},${qIndex+1});},1300);`
                        : `soundEffects.playError();`
                    }
                ">${opt}</button>`;
        }).join('');

        container.innerHTML = `
            <div style="width:100%;padding:10px 0;">
                <p style="font-size:0.85rem;color:#b2bec3;margin-bottom:8px;">
                    ${quiz.story} — Question ${qIndex+1} of ${quiz.questions.length}
                </p>
                <div style="background:white;padding:18px 20px;border-radius:15px;
                            box-shadow:0 4px 0 #ddd;margin-bottom:18px;">
                    <p style="font-size:1.2rem;font-weight:bold;color:#2d3436;line-height:1.6;">${q}</p>
                </div>
                <div style="display:flex;flex-direction:column;gap:10px;">
                    ${optHtml}
                </div>
            </div>`;
    },

    // ─────────────────────────────────────────────────────────────────────────
    // FILL IN THE BLANK (20 questions)
    // ─────────────────────────────────────────────────────────────────────────
    _blanks: [
        { s:'The ___ is shining brightly today.',         b:'sun',     o:['sun','fan','pot','log'],     h:'It gives us light and heat.' },
        { s:'I drink water from a ___.',                   b:'cup',     o:['cup','dog','hat','bag'],     h:'You drink from it.' },
        { s:'The ___ can fly high in the sky.',            b:'bird',    o:['bird','fish','cat','frog'],  h:'It has wings and feathers.' },
        { s:'She put the book on the ___.',                b:'table',   o:['table','cloud','river','hat'],h:'A piece of furniture.' },
        { s:'My school bag is ___ in colour.',             b:'blue',    o:['blue','round','fast','loud'],h:'The colour of the sky.' },
        { s:'The ___ barked loudly at the stranger.',      b:'dog',     o:['dog','hen','ant','bee'],     h:'A loyal four-legged pet.' },
        { s:'We ride to school in a ___.',                 b:'bus',     o:['bus','hat','log','box'],     h:'A large vehicle with many seats.' },
        { s:'The hen sat on her ___ to keep them warm.',   b:'eggs',    o:['eggs','stones','bags','cups'],h:'Baby chicks come from these.' },
        { s:'I wear a ___ on my head when it rains.',      b:'hat',     o:['hat','mop','rug','mat'],     h:'It keeps your head dry.' },
        { s:'The farmer grows ___ in his field.',          b:'wheat',   o:['wheat','paper','wood','iron'],h:'We make bread and chapati from it.' },
        { s:'The crow dropped ___ into the pot.',          b:'pebbles', o:['pebbles','sand','oil','milk'],h:'Small pieces of stone.' },
        { s:'The hare fell ___ during the race.',          b:'asleep',  o:['asleep','awake','down','apart'],h:'He started to sleep.' },
        { s:'The mouse chewed through the ___ of the net.',b:'ropes',   o:['ropes','leaves','sticks','mud'],h:'Thick strings that hold a net.' },
        { s:'The fox could not reach the ___ on the vine.',b:'grapes',  o:['grapes','apples','mangoes','berries'],h:'Purple or green fruit on a vine.' },
        { s:'The woodcutter was ___ and told the truth.',  b:'honest',  o:['honest','greedy','tired','angry'],h:'He always told the truth.' },
        { s:'The milkmaid was carrying a ___ of milk.',    b:'pail',    o:['pail','pot','bag','basket'],  h:'A bucket-shaped container.' },
        { s:'The goose laid a ___ egg every morning.',     b:'golden',  o:['golden','broken','small','white'],h:'It was made of gold.' },
        { s:'The ___ blew hard but the man held his coat.',b:'wind',    o:['wind','sun','rain','cloud'],   h:'Moving air.' },
        { s:'The ant stored food for the ___.',            b:'winter',  o:['winter','summer','spring','evening'],h:'The cold season.' },
        { s:'The greedy dog ___ its bone into the river.', b:'dropped', o:['dropped','threw','hid','lost'], h:'It fell from his mouth.' },
    ],

    fillBlank: function(container, index) {
        if (index >= contentClass2._blanks.length) {
            container.innerHTML = `
                <div style="text-align:center;margin-top:50px;">
                    <div style="font-size:3rem;">🎉</div>
                    <h2 style="color:#e17055;margin:15px 0;">All 20 done! Excellent!</h2>
                    <button class="primary-btn" style="margin-top:20px;"
                        onclick="app.backToGrade()">Back to Menu</button>
                </div>`;
            if(window.confetti) confetti.fire();
            return;
        }

        const { s, b, o, h } = contentClass2._blanks[index];
        const display = s.replace('___', `<span style="color:#e17055;font-weight:bold;border-bottom:3px solid #e17055;padding:0 8px;">___</span>`);
        const fullSentence = s.replace('___', b);
        const shuffled = [...o].sort(() => Math.random() - 0.5);

        const optHtml = shuffled.map(opt => {
            const isRight = (opt === b);
            return `<button
                style="font-size:1.2rem;padding:12px 22px;background:white;
                       color:#2d3436;border:2px solid #b2bec3;border-radius:10px;
                       font-weight:bold;"
                onclick="
                    this.style.background='${isRight ? '#55efc4' : '#fab1a0'}';
                    this.style.borderColor='${isRight ? '#00b894' : '#e17055'}';
                    ${isRight
                        ? `speechEngine.speak('${fullSentence}',0.9);
                           soundEffects.playSuccess();storage.addStars('class2',2);
                           if(window.confetti)confetti.fire();
                           setTimeout(function(){contentClass2.fillBlank(document.getElementById('exercise-content'),${index+1});},1600);`
                        : `soundEffects.playError();`
                    }
                ">${opt}</button>`;
        }).join('');

        container.innerHTML = `
            <div style="width:100%;padding:10px 0;">
                <p style="text-align:center;font-size:0.85rem;color:#b2bec3;">
                    Question ${index+1} of ${contentClass2._blanks.length}
                </p>
                <div style="background:white;padding:20px;border-radius:15px;
                            box-shadow:0 4px 0 #ddd;margin:12px 0;text-align:center;">
                    <p style="font-size:1.35rem;color:#2d3436;line-height:2.2;">${display}</p>
                    <p style="font-size:0.9rem;color:#b2bec3;font-style:italic;">Hint: ${h}</p>
                </div>
                <p style="text-align:center;font-size:1rem;color:#636e72;margin-bottom:12px;">
                    Choose the correct word:
                </p>
                <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
                    ${optHtml}
                </div>
            </div>`;
    },

    // ─────────────────────────────────────────────────────────────────────────
    // RHYME TIME (8 rounds)
    // ─────────────────────────────────────────────────────────────────────────
    _rhymes: [
        { word:'cat',   right:['bat','hat','mat','rat','sat'], wrong:['dog','sun','big','cup','hen'] },
        { word:'sun',   right:['bun','fun','run','gun','done'],wrong:['cat','bed','log','sit','bag'] },
        { word:'bed',   right:['red','fed','led','shed','wed'],wrong:['hat','pig','mop','fan','cup'] },
        { word:'dog',   right:['log','fog','jog','hog','bog'], wrong:['cat','cup','sit','fan','hen'] },
        { word:'big',   right:['dig','fig','pig','wig','jig'], wrong:['sun','hat','mop','bed','bus'] },
        { word:'cake',  right:['lake','make','take','bake','wake'],wrong:['moon','dog','ant','frog','ship'] },
        { word:'night', right:['light','right','sight','tight','might'],wrong:['bird','frog','star','book','desk'] },
        { word:'rain',  right:['train','chain','plain','grain','brain'],wrong:['wind','cloud','snow','frog','bird'] },
    ],

    rhymeTime: function(container, index) {
        if (index >= contentClass2._rhymes.length) {
            container.innerHTML = `
                <div style="text-align:center;margin-top:50px;">
                    <div style="font-size:3.5rem;">🎵</div>
                    <h2 style="color:#00b894;margin:15px 0;">Super Rhymer! All done!</h2>
                    <button class="primary-btn" style="margin-top:20px;"
                        onclick="app.backToGrade()">Back to Menu</button>
                </div>`;
            if(window.confetti) confetti.fire();
            return;
        }

        const { word, right, wrong } = contentClass2._rhymes[index];
        const all = [...right, ...wrong].sort(() => Math.random() - 0.5);

        const optHtml = all.map(opt => {
            const isRight = right.includes(opt);
            return `<button id="rh-${index}-${opt}"
                style="font-size:1.25rem;font-weight:bold;padding:12px 18px;
                       background:white;color:#2d3436;border:3px solid #b2bec3;
                       border-radius:12px;"
                onclick="
                    var el = document.getElementById('rh-${index}-${opt}');
                    el.style.background='${isRight ? '#55efc4' : '#fab1a0'}';
                    el.style.borderColor='${isRight ? '#00b894' : '#e17055'}';
                    el.disabled=true;
                    speechEngine.speak('${opt}',0.9);
                    ${isRight ? 'soundEffects.playSuccess();storage.addStars(\'class2\',1);' : 'soundEffects.playError();'}
                ">${opt}</button>`;
        }).join('');

        container.innerHTML = `
            <div style="width:100%;padding:10px 0;text-align:center;">
                <p style="font-size:0.85rem;color:#b2bec3;">Round ${index+1} of ${contentClass2._rhymes.length}</p>
                <p style="font-size:1rem;color:#636e72;margin:10px 0;">
                    Tap all the words that <strong>rhyme</strong> with:
                </p>
                <div style="background:white;border-radius:15px;padding:20px 30px;
                            box-shadow:0 4px 0 #ddd;display:inline-block;margin-bottom:20px;
                            cursor:pointer;"
                     onclick="speechEngine.speak('${word}',0.8)">
                    <p style="font-size:4rem;font-weight:bold;color:#e17055;margin:0;">${word}</p>
                    <p style="font-size:0.8rem;color:#b2bec3;margin:4px 0 0;">Tap to hear it</p>
                </div>
                <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:20px;">
                    ${optHtml}
                </div>
                <button class="primary-btn" style="background:#00b894;box-shadow:0 4px 0 #00cec9;"
                    onclick="contentClass2.rhymeTime(document.getElementById('exercise-content'),${index+1})">
                    Next Round
                </button>
            </div>`;
    },

    // ─────────────────────────────────────────────────────────────────────────
    // POEM CORNER (CBSE Marigold Class 2 poems)
    // ─────────────────────────────────────────────────────────────────────────
    _poems: [
        {
            title: 'Rain, Rain, Go Away',
            lines: [
                'Rain, rain, go away,',
                'Come again another day.',
                'Little children want to play,',
                'Rain, rain, go away!'
            ]
        },
        {
            title: 'Twinkle Twinkle Little Star',
            lines: [
                'Twinkle, twinkle, little star,',
                'How I wonder what you are!',
                'Up above the world so high,',
                'Like a diamond in the sky.',
                'Twinkle, twinkle, little star,',
                'How I wonder what you are!'
            ]
        },
        {
            title: 'Baa Baa Black Sheep',
            lines: [
                'Baa, baa, black sheep,',
                'Have you any wool?',
                'Yes sir, yes sir,',
                'Three bags full.',
                'One for the master,',
                'One for the dame,',
                'And one for the little boy',
                'Who lives down the lane.'
            ]
        },
        {
            title: 'Humpty Dumpty',
            lines: [
                'Humpty Dumpty sat on a wall,',
                'Humpty Dumpty had a great fall.',
                'All the king\'s horses and all the king\'s men,',
                'Couldn\'t put Humpty together again.'
            ]
        },
        {
            title: 'Jack and Jill',
            lines: [
                'Jack and Jill went up the hill',
                'To fetch a pail of water.',
                'Jack fell down and broke his crown,',
                'And Jill came tumbling after.'
            ]
        },
        {
            title: 'The Alphabet Song',
            lines: [
                'A B C D E F G,',
                'H I J K L M N O P,',
                'Q R S T U V,',
                'W X Y and Z.',
                'Now I know my A B C,',
                'Next time won\'t you sing with me!'
            ]
        },
    ],

    poemMenu: function(container) {
        let html = `
            <p style="text-align:center;color:#636e72;margin-bottom:15px;font-size:1rem;">
                Tap a poem to read and listen to it line by line!
            </p>
            <div style="display:flex;flex-direction:column;gap:10px;width:100%;">`;
        contentClass2._poems.forEach((p, i) => {
            html += `
                <button onclick="contentClass2.showPoem(${i})"
                    style="background:white;color:#6c5ce7;border:3px solid #6c5ce7;
                           border-radius:12px;padding:15px;font-size:1.05rem;text-align:left;">
                    🎤 Poem ${i+1}: <strong>${p.title}</strong>
                </button>`;
        });
        html += `</div>`;
        container.innerHTML = html;
    },

    showPoem: function(index) {
        const poem = contentClass2._poems[index];
        const container = document.getElementById('exercise-content');

        const linesHtml = poem.lines.map((line, i) =>
            `<p id="poem-line-${i}"
                style="font-size:1.3rem;line-height:2;cursor:pointer;
                       padding:5px 10px;border-radius:8px;transition:background 0.3s;"
                onclick="
                    document.querySelectorAll('[id^=poem-line-]').forEach(function(el){
                        el.style.background='transparent';el.style.color='#2d3436';
                    });
                    this.style.background='#FFE66D';
                    this.style.color='#2d3436';
                    speechEngine.speak('${line.replace(/'/g,"\\'")}', 0.85);
                ">${line}</p>`
        ).join('');

        const fullPoem = poem.lines.join('. ');

        container.innerHTML = `
            <div style="width:100%;padding:10px 0;">
                <h3 style="text-align:center;color:#6c5ce7;margin-bottom:5px;">${poem.title}</h3>
                <p style="text-align:center;font-size:0.9rem;color:#b2bec3;margin-bottom:20px;">
                    Tap any line to hear it!
                </p>
                <div style="background:white;padding:20px 25px;border-radius:15px;
                            box-shadow:0 4px 0 #ddd;margin-bottom:20px;
                            font-family:'Quicksand',sans-serif;">
                    ${linesHtml}
                </div>
                <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                    <button class="primary-btn" style="background:#6c5ce7;box-shadow:0 4px 0 #a29bfe;"
                        onclick="speechEngine.speak('${fullPoem.replace(/'/g,"\\'")}', 0.85)">
                        Read Full Poem
                    </button>
                    <button class="primary-btn" style="background:#00b894;box-shadow:0 4px 0 #00cec9;"
                        onclick="contentClass2.poemMenu(document.getElementById('exercise-content'))">
                        Choose Another Poem
                    </button>
                </div>
            </div>`;
    }

};
