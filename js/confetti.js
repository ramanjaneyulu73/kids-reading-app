// Simple Confetti Implementation
const confetti = {
    fire: function() {
        const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#ff9ff3', '#54a0ff'];
        
        for (let i = 0; i < 50; i++) {
            const conf = document.createElement('div');
            conf.style.position = 'fixed';
            conf.style.width = '10px';
            conf.style.height = '10px';
            conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            conf.style.left = '50%';
            conf.style.top = '50%';
            conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            conf.style.zIndex = '9999';
            conf.style.pointerEvents = 'none';
            document.body.appendChild(conf);
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = 100 + Math.random() * 200;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity - 200; // slight upward bias
            
            conf.animate([
                { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
                { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 1000,
                easing: 'cubic-bezier(0, .9, .57, 1)'
            }).onfinish = () => conf.remove();
        }
    }
};
