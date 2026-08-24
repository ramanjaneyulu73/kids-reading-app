# Kids Smart Reading App

A free, offline-capable Progressive Web App (PWA) designed to help young children (UKG to Class 2) learn to read using phonics, sight words, stories, and interactive exercises - built specifically for Indian kids with Indian English (en-IN) voice.

Live App: https://ramanjaneyulu73.github.io/kids-reading-app/

## Who Is This For?

| Grade    | Age     | Focus                                         |
|----------|---------|-----------------------------------------------|
| UKG      | 4-5 yrs | Phonics A-Z, CVC Words, Sight Words           |
| Class 1  | 6-7 yrs | Fluency Pyramids, Sentence Trains, Word Families |
| Class 2  | 7-8 yrs | Story Reading, Comprehension, Poems, Rhyming  |

## Features

### UKG Section
- Phonics A-Z Soundboard: Tap any letter to hear its pure phoneme sound
- Automated Phonics Test Suite: Loops A to Z automatically with visual highlight
- CVC Word Builder: 30 words across all 5 short vowels (a/e/i/o/u)
- Heart Words (Sight Words): 40 Dolch Pre-Primer and Primer words with example sentences

### Class 1 Section
- Fluency Pyramids: 6 pyramids, each building a sentence word by word
- Sentence Train: 8 shuffled word puzzles
- Word Families: 6 families (-at, -an, -ig, -og, -it, -en) with example sentences
- Sight Word Reader: 12 sentences, tap to hear read aloud

### Class 2 Section
- Smart Story Reader: 10 full CBSE-level moral stories with word-by-word audio highlight
- Comprehension Quizzes: 30 questions (3 per story)
- Fill in the Blank: 20 sentences linked to story vocabulary
- Rhyme Time: 8 rounds of finding rhyming words
- Poem Corner: 6 CBSE poems, tap any line to hear it read aloud

### Speech Engine
- Indian English (en-IN) accent enforced on all TTS
- Pure phoneme sounds - schwa-based phoneme map (not letter names)
- Word-by-word highlighting in Smart Reader

### PWA (Progressive Web App)
- Works offline once loaded
- Add to Home Screen on Android and iOS
- Service Worker for fast load times

## Getting Started

### Use the Live App
Open on any phone or tablet: https://ramanjaneyulu73.github.io/kids-reading-app/
Then tap Add to Home Screen in your browser.

### Run Locally
`
git clone https://github.com/ramanjaneyulu73/kids-reading-app.git
cd kids-reading-app
python -m http.server 8080
`
Open http://localhost:8080/ in your browser.

## Project Structure

`
kids-reading-app/
|-- index.html              # Main SPA shell
|-- manifest.json           # PWA manifest
|-- sw.js                   # Service Worker (offline caching)
|-- css/
|   |-- app.css             # Base styles, variables, layout
|   |-- exercises.css       # Exercise card and reader styles
|   +-- animations.css      # Animation styles
+-- js/
    |-- app.js              # Core routing
    |-- speech-engine.js    # TTS engine with en-IN + phoneme map
    |-- exercises-engine.js # Smart Reader and Fluency Ladder
    |-- sound-effects.js    # Web Audio API synth sounds
    |-- confetti.js         # Canvas particle confetti
    |-- storage.js          # LocalStorage star counters
    |-- ai-helper.js        # Gemini API stub (future)
    |-- content-ukg.js      # All UKG exercises and content
    |-- content-class1.js   # All Class 1 exercises and content
    +-- content-class2.js   # All Class 2 exercises and content
`

## Tech Stack

| Layer        | Technology                        |
|--------------|-----------------------------------|
| Frontend     | Vanilla HTML5, CSS3, JavaScript   |
| Fonts        | Google Fonts - Quicksand          |
| Text-to-Speech | Web Speech API (browser built-in) |
| Offline      | Service Worker + Cache API        |
| Animations   | Canvas API, CSS transitions       |
| Storage      | LocalStorage                      |
| Hosting      | GitHub Pages (free)               |

No build tools. No Node.js. No dependencies. Just plain files.

## Planned Improvements

- AI Story Generator: Paste any text and Gemini AI creates a story and quiz
- Speech Recognition: App listens to child read aloud
- Parent Dashboard: Progress tracking per child
- Multiple Child Profiles
- Digraphs and Magic E phonics
- Class 3 and 4 content

## Built With Love

Built to solve a real problem - Teaching reading has become a nightmare.
Made for Indian kids. Indian English. CBSE curriculum. Free forever.

## License

MIT License - free to use, modify, and share.
