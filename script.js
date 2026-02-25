/* ============================================
   Portfolio — Refha Anggita Nazla
   JavaScript: Animations, Navigation, Counters
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---------- Navbar Scroll Effect ----------
    const navbar = document.querySelector('.navbar');
    const handleNavScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', handleNavScroll);

    // ---------- Mobile Hamburger ----------
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ---------- Active Nav Link on Scroll ----------
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

    const highlightNav = () => {
        const scrollY = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navAnchors.forEach(a => a.classList.remove('active'));
                const active = document.querySelector(`.nav-links a[href="#${id}"]`);
                if (active) active.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', highlightNav);

    // ---------- Scroll Animations (Intersection Observer) ----------
    const animatedEls = document.querySelectorAll('.animate-on-scroll');

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    animatedEls.forEach(el => scrollObserver.observe(el));

    // ---------- Count-Up Animation ----------
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = new Set();

    const countUp = (el) => {
        const target = parseInt(el.getAttribute('data-target'));
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            el.textContent = prefix + current + suffix;

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                el.textContent = prefix + target + suffix;
            }
        };
        requestAnimationFrame(animate);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated.has(entry.target)) {
                countersAnimated.add(entry.target);
                countUp(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));

    // ---------- Smooth Scroll for Anchors ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ---------- Floating Particles (Hero Background) ----------
    const createParticles = () => {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const canvas = document.createElement('canvas');
        canvas.classList.add('particles-canvas');
        canvas.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;';
        hero.prepend(canvas);

        const ctx = canvas.getContext('2d');
        let particles = [];
        const particleCount = 50;

        const resize = () => {
            canvas.width = hero.offsetWidth;
            canvas.height = hero.offsetHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.4 + 0.1;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                    this.reset();
                }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 69, 0, ${this.opacity})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        };
        animateParticles();
    };

    createParticles();

    // ---------- Skill Detail Modal ----------
    const skillData = {
        'tiktok-live': {
            title: 'TikTok Live Hosting & Co-Host',
            icon: '🎥',
            description: 'Berpengalaman memandu live streaming dengan interaksi penonton yang tinggi, melakukan demonstrasi produk yang menarik, dan mempertahankan retensi penonton selama durasi live untuk memaksimalkan konversi penjualan.'
        },
        'tiktok-shop': {
            title: 'TikTok Shop Operations & Seller System',
            icon: '🛒',
            description: 'Menguasai dashboard Seller Center TikTok Shop, mengatur kampanye kilat (flash sale), manajemen voucher, merespons interaksi pelanggan, dan pengunggahan produk dengan SEO yang optimal.'
        },
        'inventory': {
            title: 'Inventory & Warehouse Management',
            icon: '📦',
            description: 'Memantau pergerakan stok barang secara real-time, memastikan ketersediaan barang untuk promosi live, dan berkoordinasi dengan tim gudang untuk memastikan pengiriman tepat waktu tanpa kendala.'
        },
        'erp': {
            title: 'ERP System (Enterprise Resource Planning)',
            icon: '📊',
            description: 'Terbiasa menggunakan sistem ERP untuk mengelola data penjualan secara terpusat, melacak laporan keuangan, memproses pesanan otomatis, dan mengintegrasikan operasional dari hulu ke hilir.'
        },
        'digital-marketing': {
            title: 'Digital Marketing & Content Planning',
            icon: '📢',
            description: 'Menyusun strategi konten untuk platform sosial media, merencanakan kalender editorial (content pillar), menganalisis performa kampanye pemasaran digital, dan merancang strategi untuk meningkatkan brand awareness.'
        },
        'obs-setup': {
            title: 'OBS / TikTok Live Setting & Technical Setup',
            icon: '🎙️',
            description: 'Ahli dalam mengatur perangkat lunak streaming (seperti OBS Studio), setting pencahayaan (lighting), pengaturan audio (microphone/soundcard), dan tata letak visual kamera untuk menghasilkan kualitas live stream yang jernih dan profesional.'
        },
        'customer-service': {
            title: 'Customer Service & Complaint Handling',
            icon: '💬',
            description: 'Berkomunikasi dengan pelanggan secara empatik baik melalui chat maupun live, menyelesaikan keluhan atau masalah teknis pesanan dengan cepat, dan memastikan tingkat kepuasan pelanggan (customer rating) tetap tinggi.'
        },
        'project-management': {
            title: 'Project Management & Campaign Strategy',
            icon: '📈',
            description: 'Memimpin eksekusi kampanye promosi dari tahap perencanaan hingga akhir, menetapkan target (KPI) untuk tim, mengalokasikan budget promosi, dan memantau progres harian secara berkala untuk mencapai target revenue.'
        },
        'marketplace': {
            title: 'Marketplace Synchronization',
            icon: '🌐',
            description: 'Menyelaraskan informasi produk, menjaga konsistensi harga, dan mengelola ketersediaan stok di berbagai platform e-commerce secara bersamaan untuk mencegah discrepansi data (overselling).'
        }
    };

    const modalOverlay = document.getElementById('skill-modal');
    const modalClose = document.getElementById('modal-close');
    const modalIcon = document.getElementById('modal-icon');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const skillCards = document.querySelectorAll('.skill-card');

    const openModal = (skillId) => {
        const data = skillData[skillId];
        if (data) {
            modalIcon.textContent = data.icon;
            modalTitle.textContent = data.title;
            modalBody.innerHTML = `<p>${data.description}</p>`;
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    };

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    skillCards.forEach(card => {
        card.addEventListener('click', () => {
            const skillId = card.getAttribute('data-skill');
            if (skillId) {
                openModal(skillId);
            }
        });
    });

    modalClose.addEventListener('click', closeModal);

    // Close when clicking outside modal content
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

});
