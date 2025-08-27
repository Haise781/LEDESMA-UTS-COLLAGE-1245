// Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Active navigation highlighting
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('.section');
            const navLinks = document.querySelectorAll('.nav-link');
            
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 150;
                const sectionHeight = section.clientHeight;
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('active');
                }
            });
        });

        // Scroll reveal animation
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-reveal').forEach(element => {
            observer.observe(element);
        });

        // Add some interactive sparkle effects on photo hover
        document.querySelectorAll('.photo-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                // Create temporary sparkle effect
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '✨';
                sparkle.style.position = 'absolute';
                sparkle.style.top = '10px';
                sparkle.style.right = '10px';
                sparkle.style.fontSize = '1.5rem';
                sparkle.style.animation = 'sparkle 1s ease-in-out';
                sparkle.style.pointerEvents = 'none';
                
                this.appendChild(sparkle);
                
                setTimeout(() => {
                    if (this.contains(sparkle)) {
                        this.removeChild(sparkle);
                    }
                }, 1000);
            });
        });

        // Add dynamic background animation
        let hue = 0;
        setInterval(() => {
            hue = (hue + 0.5) % 360;
            document.body.style.background = `linear-gradient(135deg, 
                hsl(${hue}, 70%, 95%), 
                hsl(${(hue + 30) % 360}, 70%, 95%), 
                hsl(${(hue + 60) % 360}, 70%, 95%))`;
        }, 100);