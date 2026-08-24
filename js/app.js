const app = {
    currentScreen: 'dashboard',
    currentGrade: null,

    showScreen: function(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(s => {
            s.style.display = 'none';
            s.classList.remove('active');
        });

        // Show target screen
        const target = document.getElementById(screenId);
        target.style.display = 'flex';
        // Small delay for CSS transition if we add one
        setTimeout(() => target.classList.add('active'), 50);

        this.currentScreen = screenId;

        // Remember which grade we are in for the "Back" button inside exercises
        if (screenId === 'ukg-screen' || screenId === 'class1-screen' || screenId === 'class2-screen' || screenId === 'parent-screen') {
            this.currentGrade = screenId;
            sessionStorage.setItem('lastGrade', screenId); // persist across exercise navigations
        }


        // Initialize grade content if opening a grade screen
        if (screenId === 'ukg-screen') contentUkg.renderMenu();
        if (screenId === 'class1-screen') contentClass1.renderMenu();
        if (screenId === 'class2-screen') contentClass2.renderMenu();
        
        // Play gentle transition sound
        if(window.soundEffects) soundEffects.playTick();
    },

    backToGrade: function() {
        // Use currentGrade, fallback to sessionStorage, then dashboard
        const grade = this.currentGrade || sessionStorage.getItem('lastGrade') || 'dashboard';
        this.showScreen(grade);
    },


    openExercise: function(title, exerciseLogicFn) {
        document.getElementById('exercise-title').innerText = title;
        const container = document.getElementById('exercise-content');
        container.innerHTML = ''; // clear previous
        
        this.showScreen('exercise-screen');
        
        // Call the specific logic function for this exercise
        exerciseLogicFn(container);
    },

    generateLesson: function() {
        const text = document.getElementById('homework-input').value;
        if (!text.trim()) {
            alert("Please paste some homework text first!");
            return;
        }

        // Use AI helper if API key exists, otherwise fallback
        const apiKey = document.getElementById('api-key').value;
        if (apiKey) {
            alert("AI Magic generation would start here! (Pending implementation)");
            // aiHelper.generateLesson(text, apiKey);
        } else {
            // Basic fallback
            this.basicLessonGenerator(text);
        }
    },

    basicLessonGenerator: function(text) {
        // Just creates a reader exercise out of it
        this.openExercise("Custom Homework", (container) => {
            exercisesEngine.renderSmartReader(container, text);
        });
    },

    saveSettings: function() {
        const key = document.getElementById('api-key').value;
        localStorage.setItem('gemini_key', key);
        alert("Settings saved!");
    }
};

// Initialize
window.onload = () => {
    // Load API key if saved
    const savedKey = localStorage.getItem('gemini_key');
    if (savedKey) {
        document.getElementById('api-key').value = savedKey;
    }
    
    // Load stars
    if (window.storage) storage.updateStarDisplays();
};
