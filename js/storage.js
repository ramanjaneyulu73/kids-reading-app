const storage = {
    data: {
        stars: {
            ukg: 0,
            class1: 0,
            class2: 0
        },
        homeworks: []
    },

    init: function() {
        const saved = localStorage.getItem('kids_reader_data');
        if (saved) {
            try {
                this.data = JSON.parse(saved);
            } catch(e) {
                console.error("Storage corrupted, resetting.");
            }
        }
    },

    save: function() {
        localStorage.setItem('kids_reader_data', JSON.stringify(this.data));
        this.updateStarDisplays();
    },

    addStars: function(grade, amount) {
        if (this.data.stars[grade] !== undefined) {
            this.data.stars[grade] += amount;
            this.save();
        }
    },
    
    getStars: function(grade) {
        return this.data.stars[grade] || 0;
    },

    updateStarDisplays: function() {
        const u = document.getElementById('ukg-stars');
        const c1 = document.getElementById('class1-stars');
        const c2 = document.getElementById('class2-stars');
        if(u) u.innerText = this.data.stars.ukg;
        if(c1) c1.innerText = this.data.stars.class1;
        if(c2) c2.innerText = this.data.stars.class2;
    }
};

storage.init();
