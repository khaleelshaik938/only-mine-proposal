const storyLines = [
    "Hey ! ninney my cute little parrot nakosam oka 2mins edi chudava ❤️",
    "Ninnu first time Guntur Club lo mana office meeting lo chusan... I think green saree anukunta exact gurtu ledu, but chala ante chala andhamga kanipinchav asalu... ❤️",
    "Appudu anukuna ee papa tondarga office ki vachesteh bagundu ani... ❤️",
    "Ala anukuna after one december 1st week lo office ki vachav nuvvu, then you started coming continuously to the office... ❤️",
    "First day red saree katukoni vachav, aa saree lo nuvvu unav asalu... when I saw you on that red saree I was like 'aba ilanti pilla nak mundhey enduku kanipinchaedu' ani feel ochindi... ❤️",
    "Then appati nunchi prathi roju ninnu chustuney undey vadni, ala chustu chustu anukuney vadni ela matladali ela matladali ani... ❤️",
    "One fine day nvy vachi matladav HI SIR ani ala chinna chinnaga mana madya oka conversation oka bond start aendhi... ❤️",
    "Ala chustu chustu anukune vadni, ela aena ee pilla ni padesi pelli cheseskovali ani... ❤️",
    "Ala chinna chinnaga Chatarji sir mana iddarki oka work cheparu niku gurtu undho ledo mari, mana iddariki appati nunchi cabin lo work start aendi... ❤️",
    "So than I got know that nuvvu promotional videos chestav ani, appudu ika chudali prathi roju nuvvu na cabin loki ravatam, nvy emo voice over ivatam, nenemo edit chestu niku site eyatam chala happy high gah feel avtu undey vadni... ❤️",
    "In middle I was questioning myself: 'Antra Khaleel, em aendhi niku, enduku ila aepotunav asalu?' ani... Damn girl, you literally changed me, you're making me fall for you again and again... ❤️",
    "Ala ala mana bond anedi strong avtundi anukuna time ni friend vachadu enduko telidu nuvvu athanitho matladutunte challa kopam vachedi badha vachedi so wait chesa koni rojulu... ❤️",
    "Tarvta oka roju nvy chepav thanu na friend than i feel so happy hammaya friend eh kadha ani... ❤️",
    "Frankly speaking inthaka mundhu eppudu nen ila asalu feel avaledu aba ur making me feel so special and lovable and your so so so adorable... ❤️",
    "Nak ardam aendhi inkaana life lo nuvvu unteh nen challa anteh challa happy ga untanu ani... ❤️",
    "Please dont dare to leave me at any situation, chala baga chuskunta maa, edipinchanu badha petanu, trust me chala gattiga korukuntuna nuvvu na life loki ravali ani... I LOVE YOU so so so ....much ❤️",
    "It has been 3 months… And now I know… You are the one ❤️"
];

let currentStoryIndex = 0;

// Elements
const heroSection = document.getElementById('hero');
const storySection = document.getElementById('story');
const puzzleSection = document.getElementById('puzzle');
const proposalSection = document.getElementById('proposal');
const storyContainer = document.getElementById('story-line-container');
const startBtn = document.getElementById('start-btn');
const bgMusic = document.getElementById('bg-music');
const particlesCanvas = document.getElementById('particles');
const ctx = particlesCanvas.getContext('2d');

// Particle System
let particles = [];
function initParticles() {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * particlesCanvas.width,
            y: Math.random() * particlesCanvas.height,
            size: Math.random() * 15 + 5,
            speedX: Math.random() * 0.5 - 0.25,
            speedY: Math.random() * 0.5 - 0.25,
            opacity: Math.random() * 0.4 + 0.1,
            isHeart: true
        });
    }
}

function drawHeart(x, y, size, color) {
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.quadraticCurveTo(x, y, x + size / 2, y);
    ctx.quadraticCurveTo(x + size, y, x + size, y + size / 4);
    ctx.quadraticCurveTo(x + size, y + size / 2, x + size / 2, y + size * 0.75);
    ctx.lineTo(x + size / 2, y + size * 0.75);
    ctx.lineTo(x - size / 2, y + size * 0.75); // Wait, simplified heart for canvas
    
    // Better heart path
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x, y - 3, x - 5, y - 15, x - 25, y - 15);
    ctx.bezierCurveTo(x - 55, y - 15, x - 55, y + 22.5, x - 55, y + 22.5);
    ctx.bezierCurveTo(x - 55, y + 40, x - 35, y + 62, x, y + 80);
    ctx.bezierCurveTo(x + 35, y + 62, x + 55, y + 40, x + 55, y + 22.5);
    ctx.bezierCurveTo(x + 55, y + 22.5, x + 55, y - 15, x + 25, y - 15);
    ctx.bezierCurveTo(x + 10, y - 15, x, y - 3, x, y);
    ctx.fillStyle = color;
    ctx.fill();
}

function animateParticles() {
    ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
    
    particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        
        if (p.x < 0) p.x = particlesCanvas.width;
        if (p.x > particlesCanvas.width) p.x = 0;
        if (p.y < 0) p.y = particlesCanvas.height;
        if (p.y > particlesCanvas.height) p.y = 0;
        
        ctx.globalAlpha = p.opacity;
        if (p.isHeart) {
            ctx.font = `${p.size}px serif`;
            ctx.fillStyle = '#ff4d4d'; // Bright Red hearts
            ctx.fillText('❤️', p.x, p.y);
        } else {
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
    });
    
    requestAnimationFrame(animateParticles);
}

// Transitions
function transitionTo(from, to) {
    from.classList.remove('active');
    from.classList.add('hidden');
    setTimeout(() => {
        to.classList.remove('hidden');
        to.classList.add('active');
    }, 1000);
}

// Story Interaction
startBtn.addEventListener('click', () => {
    if (bgMusic) bgMusic.play();
    transitionTo(heroSection, storySection);
    showNextStoryLine();
});

function showNextStoryLine() {
    if (currentStoryIndex < storyLines.length) {
        storyContainer.innerHTML = `<p class="story-line fade-in-text">${storyLines[currentStoryIndex]}</p>`;
        currentStoryIndex++;
    } else {
        transitionTo(storySection, puzzleSection);
    }
}

storySection.addEventListener('click', () => {
    const currentLine = storyContainer.querySelector('.story-line');
    if (currentLine) {
        currentLine.style.opacity = '0';
        currentLine.style.transform = 'scale(0.9)';
        setTimeout(() => {
            showNextStoryLine();
        }, 500);
    }
});

// Scratch Card Logic
class ScratchCard {
    constructor(cardSelector) {
        this.card = cardSelector;
        this.canvas = this.card.querySelector('.scratch-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.isDrawing = false;
        this.scratchedAmount = 0;
        this.isRevealed = false;
        
        this.init();
    }

    init() {
        // Set actual canvas resolution match container
        this.canvas.width = this.card.offsetWidth;
        this.canvas.height = this.card.offsetHeight;
        
        // Fill with scratchable layer
        const grad = this.ctx.createLinearGradient(0, 0, this.canvas.width, this.canvas.height);
        grad.addColorStop(0, '#ff9ecb');
        grad.addColorStop(1, '#ff6b6b');
        this.ctx.fillStyle = grad;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Add "Scratch Me" text
        this.ctx.fillStyle = "white";
        this.ctx.font = "bold 16px Outfit";
        this.ctx.textAlign = "center";
        this.ctx.fillText("❤️ Scratch Me ❤️", this.canvas.width / 2, this.canvas.height / 2);

        // Binding events
        this.canvas.addEventListener('mousedown', (e) => this.handleStart(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMove(e));
        window.addEventListener('mouseup', () => this.handleEnd());
        
        this.canvas.addEventListener('touchstart', (e) => this.handleStart(e.touches[0]));
        this.canvas.addEventListener('touchmove', (e) => this.handleMove(e.touches[0]));
        this.canvas.addEventListener('touchend', () => this.handleEnd());
    }

    handleStart(e) {
        this.isDrawing = true;
        this.scratch(e);
    }

    handleMove(e) {
        if (!this.isDrawing) return;
        this.scratch(e);
    }

    handleEnd() {
        this.isDrawing = false;
        this.checkReveal();
    }

    scratch(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        this.ctx.globalCompositeOperation = 'destination-out';
        this.ctx.beginPath();
        this.ctx.arc(x, y, 20, 0, Math.PI * 2);
        this.ctx.fill();
    }

    checkReveal() {
        if (this.isRevealed) return;
        
        const pixels = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height).data;
        let transparent = 0;
        for (let i = 0; i < pixels.length; i += 4) {
            if (pixels[i + 3] < 128) transparent++;
        }
        
        const percent = (transparent / (this.canvas.width * this.canvas.height)) * 100;
        if (percent > 50) {
            this.reveal();
        }
    }

    reveal() {
        this.isRevealed = true;
        this.canvas.style.transition = "opacity 0.5s ease-out";
        this.canvas.style.opacity = "0";
        setTimeout(() => {
            this.canvas.remove();
            onCardRevealed();
        }, 500);
    }
}

let revealedCards = 0;
function onCardRevealed() {
    revealedCards++;
    createHeartBurstAnimation();
    if (revealedCards === 3) {
        setTimeout(() => {
            transitionTo(puzzleSection, proposalSection);
            document.body.classList.add('proposal-active');
            startFinalSequence();
        }, 1500);
    }
}

function createHeartBurstAnimation() {
    // Already defined or similar effect
    createHeartRain();
}

// Initialize scratch cards when puzzle section becomes active
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.id === 'puzzle' && mutation.target.classList.contains('active')) {
            document.querySelectorAll('.puzzle-card').forEach(card => {
                if (!card.querySelector('.scratch-canvas')) return; // Avoid re-init
                new ScratchCard(card);
            });
            observer.disconnect();
        }
    });
});
observer.observe(puzzleSection, { attributes: true, attributeFilter: ['class'] });


function startFinalSequence() {
    setTimeout(() => {
        const arrow = document.querySelector('.arrow');
        arrow.style.animation = 'shoot 1s forwards';
        
        setTimeout(() => {
            document.getElementById('ring-container').classList.remove('hidden');
            document.getElementById('ring-container').style.animation = 'zoomIn 1s forwards';
        }, 1500);
    }, 2000);
}

// Final Buttons
document.getElementById('yes-btn').addEventListener('click', () => {
    createHeartRain();
    startConfettiBlast();
    const proposalText = document.querySelector('.proposal-text');
    proposalText.innerHTML = '<h1 class="elegant-text">I Love You Too! ❤️</h1><p class="proposal-question">Our forever starts now, Sravani...</p>';
    document.getElementById('yes-btn').style.display = 'none';
    document.getElementById('hug-btn').style.display = 'none';
});

document.getElementById('hug-btn').addEventListener('click', () => {
    createHeartRain();
    alert("🤗 Sending a tight hug! Now say YES! ❤️");
});

function createHeartRain() {
    const symbols = ['❤️', '💖', '🦋', '✨'];
    for (let i = 0; i < 120; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-particle';
            heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '-5vh';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            heart.style.opacity = Math.random() * 0.8 + 0.2;
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 5000);
        }, i * 40);
    }
}

function startConfettiBlast() {
    // Basic celebration effect
    document.body.style.transition = 'background 2s ease';
    document.body.style.background = 'radial-gradient(circle, #fff7f3 0%, #ff9ecb 100%)';
}

// Init
window.addEventListener('resize', initParticles);
initParticles();
animateParticles();
