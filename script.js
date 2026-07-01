document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. DARK / LIGHT MODE TOGGLE
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Cek preferensi tema di LocalStorage
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    if (currentTheme === 'dark') {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
    });
    
    // Mengambil semua elemen skill-pill di dalam kedua baris marquee
    const skillPills = document.querySelectorAll('.marquee-wrapper .skill-pill');

    skillPills.forEach(pill => {
        pill.addEventListener('click', () => {
            // 1. Cari dulu pill yang sebelumnya aktif, kalau ada langsung hapus class 'active'-nya
            const currentActive = document.querySelector('.skill-pill.active');
            if (currentActive) {
                currentActive.classList.remove('active');
            }
            
            // 2. Tambahkan class 'active' ke skill-pill yang baru saja kamu klik
            pill.classList.add('active');
        });
    });

    // ==========================================
    // 2. SMOOTH SCROLLING & ACTIVE NAVBAR
    // (covers both the desktop pill nav and the mobile panel nav)
    // ==========================================
    const navLinks = document.querySelectorAll('.nav-menu a, .nav-mobile-menu a');
    const sections = document.querySelectorAll('section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const headerOffset = 100; 
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }

            closeMobilePanel();
        });
    });

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current) && current !== '') {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // 3. 3D TILT EFFECT ON PHOTO
    // ==========================================
    const card = document.getElementById('tilt-card');
    if (card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            card.style.transition = 'none';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
            card.style.transition = 'transform 0.5s ease-out';
        });
    }

    // ==========================================
    // 4. LANGUAGE SWITCHER (EN / ID)
    // ==========================================
    const translations = {
        en: {
            "nav-home": "Home", "nav-about": "About", "nav-exp": "Experience", "nav-proj": "Projects", "nav-contact": "Contact",
            "hero-greeting": "HELLO, I AM",
            "hero-role": "Information Systems Student",
            "hero-desc": "Building functional, interactive, and user-centric systems with an interest in financial technology innovation and data processing.",
            "btn-projects": "View Projects", "btn-contact": "Contact Me",
            "badge-iam": "I AM", "badge-role": "INFORMATION SYSTEMS STUDENT",
            "about-text-1": "Fourth-semester Information Systems student at the University of Jember with interests in financial technology innovation, digital financial assets, internal audit, risk management, and quality control.",
            "about-text-2": "Skilled in data processing, system documentation, and requirements analysis. Seeking internship experience at OJK to support technology innovation, governance, risk management, and quality assurance in the financial services sector.",
            "date-exp1": "2025 - Present", "desc-exp1-1": "Assisted students during software engineering practicum sessions.", "desc-exp1-2": "Guided students in understanding practicum materials and assignments.", "desc-exp1-3": "Supported practicum preparation, documentation, and evaluation.",
            "date-exp2": "Jan 2026 - Dec 2026", "desc-exp2-1": "Assisted in organizing member development activities.", "desc-exp2-2": "Supported internal coordination among organization members.", "desc-exp2-3": "Contributed to member engagement programs.",
            "desc-exp3-1": "Assisted in daily site operations and equipment management.", "desc-exp3-2": "Collaborated with the field team to ensure smooth workflow.",
            "proj-subtitle": "A collection of projects I've built, ranging from user interfaces to complex backend systems.",
            "desc-proj1": "Managed project planning and coordinated with team members as a Project Manager.",
            "desc-proj2": "System Analyst. Analyzed system requirements and designed system and database flow.",
            "desc-proj3": "Programmer. Developed website features using Laravel and MySQL. Built management modules.",
            "contact-desc": "Have a project idea, a question, or just want to say hi? Feel free to drop a message. I'm always open to new collaborative opportunities.",
            "label-name": "Full Name", "label-email": "Email Address", "label-msg": "Message", "btn-send": "Send Message"
        },
        id: {
            "nav-home": "Beranda", "nav-about": "Tentang", "nav-exp": "Pengalaman", "nav-proj": "Proyek", "nav-contact": "Kontak",
            "hero-greeting": "HALO, SAYA",
            "hero-role": "Mahasiswa Sistem Informasi",
            "hero-desc": "Membangun sistem yang fungsional, interaktif, dan berpusat pada pengguna dengan ketertarikan pada inovasi teknologi finansial dan pemrosesan data.",
            "btn-projects": "Lihat Proyek", "btn-contact": "Hubungi Saya",
            "badge-iam": "SAYA", "badge-role": "MAHASISWA SISTEM INFORMASI",
            "about-text-1": "Mahasiswa Sistem Informasi semester empat di Universitas Jember dengan minat pada inovasi teknologi finansial, aset keuangan digital, audit internal, manajemen risiko, dan kontrol kualitas.",
            "about-text-2": "Terampil dalam pemrosesan data, dokumentasi sistem, dan analisis kebutuhan. Mencari pengalaman magang di OJK untuk mendukung inovasi teknologi, tata kelola, dan jaminan kualitas di sektor keuangan.",
            "date-exp1": "2025 - Sekarang", "desc-exp1-1": "Membantu mahasiswa selama sesi praktikum rekayasa perangkat lunak.", "desc-exp1-2": "Membimbing mahasiswa dalam memahami materi dan tugas praktikum.", "desc-exp1-3": "Mendukung persiapan, dokumentasi, dan evaluasi praktikum.",
            "date-exp2": "Jan 2026 - Des 2026", "desc-exp2-1": "Membantu dalam mengorganisir kegiatan pengembangan anggota.", "desc-exp2-2": "Mendukung koordinasi internal antar anggota organisasi.", "desc-exp2-3": "Berkontribusi pada program keterlibatan anggota.",
            "desc-exp3-1": "Membantu operasional harian lapangan dan manajemen peralatan.", "desc-exp3-2": "Berkolaborasi dengan tim lapangan untuk memastikan kelancaran kerja.",
            "proj-subtitle": "Koleksi proyek yang telah saya buat, mulai dari antarmuka pengguna hingga sistem backend.",
            "desc-proj1": "Mengelola perencanaan proyek dan berkoordinasi dengan anggota tim sebagai Manajer Proyek.",
            "desc-proj2": "Analis Sistem. Menganalisis kebutuhan sistem dan merancang alur sistem serta basis data.",
            "desc-proj3": "Programmer. Mengembangkan fitur website menggunakan Laravel dan MySQL. Membangun modul manajemen.",
            "contact-desc": "Punya ide proyek, pertanyaan, atau sekadar ingin menyapa? Jangan ragu untuk mengirim pesan. Saya selalu terbuka untuk peluang kolaborasi baru.",
            "label-name": "Nama Lengkap", "label-email": "Alamat Email", "label-msg": "Pesan", "btn-send": "Kirim Pesan"
        }
    };

    const langToggle = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');
    let currentLang = 'en';

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'id' : 'en';
            langText.innerText = currentLang === 'en' ? 'EN' : 'ID';
            
            for (const [id, text] of Object.entries(translations[currentLang])) {
                const element = document.getElementById(id);
                if (element) {
                    element.innerText = text;
                }
            }
        });
    }

    // ==========================================
    // 5. DUMMY FORM SUBMIT
    // ==========================================
    const contactForm = document.querySelector('.contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Pesan berhasil disimulasikan terkirim!');
            contactForm.reset();
        });
    }

    // ==========================================
    // 6. MOBILE NAV PANEL
    // ==========================================
    const navBurger = document.getElementById('nav-burger');
    const navMobilePanel = document.getElementById('nav-mobile-panel');

    function closeMobilePanel() {
        if (!navBurger || !navMobilePanel) return;
        navBurger.setAttribute('aria-expanded', 'false');
        navMobilePanel.classList.remove('open');
    }

    if (navBurger && navMobilePanel) {
        navBurger.addEventListener('click', () => {
            const isOpen = navBurger.getAttribute('aria-expanded') === 'true';
            navBurger.setAttribute('aria-expanded', String(!isOpen));
            navMobilePanel.classList.toggle('open', !isOpen);
        });
    }

    // ==========================================
    // 7. SCROLL REVEAL (progressive enhancement, respects reduced motion)
    // ==========================================
    const revealTargets = document.querySelectorAll('[data-reveal]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ('IntersectionObserver' in window && !prefersReducedMotion && revealTargets.length) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

        revealTargets.forEach(el => revealObserver.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('is-visible'));
    }

    // ==========================================
    // 8. FOOTER YEAR
    // ==========================================
    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
});