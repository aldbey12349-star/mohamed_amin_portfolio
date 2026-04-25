document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Background Animation (Particles) ---
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];

        function initCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 0.6 - 0.3;
                this.speedY = Math.random() * 0.6 - 0.3;
                this.color = 'rgba(0, 243, 255, ' + (Math.random() * 0.3) + ')';
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function createParticles() {
            particles = [];
            const count = Math.floor(window.innerWidth / 15);
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        }

        window.addEventListener('resize', () => {
            initCanvas();
            createParticles();
        });

        initCanvas();
        createParticles();
        animate();
    }

    // --- 2. Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('translate-x-full');
        });
        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.add('translate-x-full');
            }
        });
    }

    // --- 3. Data Injection from Config ---
    if (typeof config !== 'undefined') {
        // Personal & Header
        if(document.getElementById('header-name-en')) document.getElementById('header-name-en').textContent = config.personal.englishName;
        if(document.getElementById('header-logo')) document.getElementById('header-logo').src = config.personal.logoImage;
        if(document.getElementById('header-phone-val')) document.getElementById('header-phone-val').textContent = config.personal.callNumber;
        if(document.getElementById('header-call-btn')) document.getElementById('header-call-btn').href = `tel:${config.personal.callNumber}`;
        if(document.getElementById('sidebar-name')) document.getElementById('sidebar-name').textContent = config.personal.name;
        if(document.getElementById('sidebar-copyright')) document.getElementById('sidebar-copyright').textContent = config.personal.copyright;
        if(document.getElementById('sidebar-img')) document.getElementById('sidebar-img').src = config.personal.profileImage;
        
        // About
        if(document.getElementById('about-description')) document.getElementById('about-description').textContent = config.about.description;
        if(document.getElementById('about-img')) document.getElementById('about-img').src = config.about.image;
        if(document.getElementById('stat-projects')) document.getElementById('stat-projects').textContent = config.about.stats[0].value + '+';
        if(document.getElementById('stat-exp')) document.getElementById('stat-exp').textContent = config.about.stats[1].value + '+';

        // Software Skills
        const softwareGrid = document.getElementById('software-grid');
        if (softwareGrid) {
            softwareGrid.innerHTML = '';
            config.software.forEach(sw => {
                const div = document.createElement('div');
                div.className = 'glass-effect p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-4 hover:border-neon-blue transition-all group';
                div.innerHTML = `
                    <i class="${sw.icon} text-4xl group-hover:scale-110 transition-transform" style="color: ${sw.color}"></i>
                    <span class="font-bold text-sm tracking-widest uppercase">${sw.name}</span>
                `;
                softwareGrid.appendChild(div);
            });
        }

        // Services
        const servicesGrid = document.getElementById('services-grid');
        if (servicesGrid) {
            servicesGrid.innerHTML = '';
            config.services.forEach(s => {
                const div = document.createElement('div');
                div.className = 'glass-effect p-10 rounded-[2.5rem] border border-neon-blue/10 hover:border-neon-blue transition-all group relative overflow-hidden';
                div.innerHTML = `
                    <i class="${s.icon} text-5xl text-neon-blue mb-8 group-hover:scale-110 transition-transform block"></i>
                    <h3 class="text-2xl font-black mb-4 uppercase tracking-tight">${s.title}</h3>
                    <p class="text-gray-400 mb-8 leading-relaxed">${s.description}</p>
                    <div class="flex flex-wrap gap-2">
                        ${s.tags.map(t => `<span class="text-[10px] font-bold uppercase tracking-widest bg-neon-blue/10 text-neon-blue px-4 py-1.5 rounded-full border border-neon-blue/20">${t}</span>`).join('')}
                    </div>
                `;
                servicesGrid.appendChild(div);
            });
        }

        // Portfolio
        const filterContainer = document.getElementById('portfolio-filters');
        const portfolioGrid = document.getElementById('portfolio-grid');

        function renderPortfolio(filter = 'الكل') {
            if (!portfolioGrid) return;
            portfolioGrid.innerHTML = '';
            const filtered = filter === 'الكل' ? config.portfolio.items : config.portfolio.items.filter(i => i.category === filter);
            
            filtered.forEach(item => {
                const div = document.createElement('div');
                div.className = 'portfolio-item group cursor-pointer animate-fadeIn';
                div.innerHTML = `
                    <div class="relative overflow-hidden rounded-[1.5rem] aspect-video border border-white/10 group-hover:border-neon-blue transition-all">
                        <img src="${item.thumb}" alt="${item.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                        <div class="portfolio-overlay backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 absolute inset-0 bg-black/60">
                            <span class="text-xs text-neon-blue font-black uppercase tracking-[0.2em] mb-2">${item.category}</span>
                            <h4 class="text-2xl font-black uppercase tracking-tight text-white">${item.title}</h4>
                            <a href="${item.url}" target="_blank" class="mt-6 w-14 h-14 bg-neon-blue rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(0,243,255,0.5)] hover:scale-110 transition-transform">
                                <i class="fas ${item.type === 'youtube' ? 'fa-play' : 'fa-expand'} text-xl"></i>
                            </a>
                        </div>
                    </div>
                `;
                portfolioGrid.appendChild(div);
            });
        }

        if (filterContainer) {
            filterContainer.innerHTML = '';
            config.portfolio.categories.forEach(cat => {
                const btn = document.createElement('button');
                btn.className = `filter-btn font-bold uppercase tracking-widest text-xs px-6 py-2 rounded-full border border-white/10 transition-all ${cat === 'الكل' ? 'bg-neon-blue text-black border-neon-blue' : 'text-gray-400 hover:border-neon-blue hover:text-neon-blue'}`;
                btn.textContent = cat;
                btn.onclick = () => {
                    document.querySelectorAll('.filter-btn').forEach(b => {
                        b.classList.remove('bg-neon-blue', 'text-black', 'border-neon-blue');
                        b.classList.add('text-gray-400', 'border-white/10');
                    });
                    btn.classList.add('bg-neon-blue', 'text-black', 'border-neon-blue');
                    btn.classList.remove('text-gray-400', 'border-white/10');
                    renderPortfolio(cat);
                };
                filterContainer.appendChild(btn);
            });
        }

        renderPortfolio();

        // Contact
        if(document.getElementById('contact-call-btn')) document.getElementById('contact-call-btn').href = `tel:${config.personal.callNumber}`;
        if(document.getElementById('contact-wa-btn')) document.getElementById('contact-wa-btn').href = `https://wa.me/${config.personal.whatsappNumber}`;
        if(document.getElementById('footer-copyright')) document.getElementById('footer-copyright').textContent = config.personal.copyright;
        if(document.getElementById('floating-wa')) document.getElementById('floating-wa').href = `https://wa.me/${config.personal.whatsappNumber}`;

        // Social
        if(document.getElementById('social-instagram')) document.getElementById('social-instagram').href = config.social.instagram;
        if(document.getElementById('social-tiktok')) document.getElementById('social-tiktok').href = config.social.tiktok;
        if(document.getElementById('social-snapchat')) document.getElementById('social-snapchat').href = config.social.snapchat;
        if(document.getElementById('social-facebook')) document.getElementById('social-facebook').href = config.social.facebook;
    }

    // --- 4. Scroll Reveal ---
    const sections = document.querySelectorAll('section');
    const revealOnScroll = () => {
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 400) {
                section.classList.add('visible');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // --- 5. Preloader Hider ---
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 700);
        }
    });
});
