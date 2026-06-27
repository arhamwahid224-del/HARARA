/* ============================================
   HARARA V2 - Premium Product Prototype
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initScrollProgress();
    initNavbarScroll();
    initMobileMenu();
    initAnimatedCounters();
    initLiveWeatherSimulation();
    initInteractiveHeatIndexCalculator();
    initSmartAlertSystem();
    initAppPreview();
    initFamilyMode();
    initWorkerSafetyMode();
    initCoolPointMap();
    initSOSSystem();
    initHowItWorksAnimation();
    initTestimonialCarousel();
    initFAQAccordion();
    initContactForm();
    initScrollAnimations();
    initSmoothScroll();
    initMicroInteractions();
    initParallaxEffects();
    initRippleEffects();
});

/* ============================================
   MICRO INTERACTIONS
   ============================================ */

function initMicroInteractions() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn, .cta-button, .family-action-btn, .worker-action-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add hover lift effect to cards
    const cards = document.querySelectorAll('.card, .problem-card, .feature-card, .future-card, .testimonial-card, .family-card, .cool-point-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Let CSS handle the transform
        });
        
        card.addEventListener('mouseleave', function() {
            // Let CSS handle the transform
        });
    });

    // Add icon rotation on hover
    const iconButtons = document.querySelectorAll('.cta-button, .contact-link');
    
    iconButtons.forEach(btn => {
        const icon = btn.querySelector('svg');
        if (icon) {
            btn.addEventListener('mouseenter', function() {
                icon.style.transform = 'translateX(4px) rotate(5deg)';
                icon.style.transition = 'transform 0.3s ease';
            });
            
            btn.addEventListener('mouseleave', function() {
                icon.style.transform = 'translateX(0) rotate(0deg)';
            });
        }
    });

    // Add glow effect on input focus
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.boxShadow = '0 0 0 3px rgba(255, 122, 0, 0.1), 0 0 20px rgba(255, 122, 0, 0.2)';
        });
        
        input.addEventListener('blur', function() {
            this.style.boxShadow = '';
        });
    });

    // Add magnetic effect to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    });
}

/* ============================================
   RIPPLE EFFECTS
   ============================================ */

function initRippleEffects() {
    // Already handled in initMicroInteractions
}

/* ============================================
   PARALLAX EFFECTS
   ============================================ */

function initParallaxEffects() {
    const heroBackground = document.querySelector('.hero-background');
    const gradientBlobs = document.querySelectorAll('.gradient-blob');
    
    if (heroBackground) {
        window.addEventListener('scroll', throttle(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            
            heroBackground.style.transform = `translateY(${rate}px)`;
            
            gradientBlobs.forEach((blob, index) => {
                const blobRate = rate * (0.5 + index * 0.2);
                blob.style.transform = `translateY(${blobRate}px)`;
            });
        }, 16));
    }
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

function debounce(func, wait) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

function animateValue(element, start, end, duration, suffix = '') {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        
        element.textContent = Math.round(current * 10) / 10 + suffix;
    }, 16);
}

/* ============================================
   SCROLL PROGRESS
   ============================================ */

function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    
    if (!progressBar) return;
    
    window.addEventListener('scroll', throttle(() => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = progress + '%';
    }, 16));
}

/* ============================================
   NAVBAR SCROLL
   ============================================ */

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    window.addEventListener('scroll', throttle(() => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, 16));
}

/* ============================================
   MOBILE MENU
   ============================================ */

function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!mobileToggle || !navLinks) return;
    
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const links = navLinks.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
        }
    });
}

/* ============================================
   ANIMATED COUNTERS
   ============================================ */

function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target') || counter.textContent);
                const duration = 2000;
                
                animateValue(counter, 0, target, duration);
                
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.timeline-item, .card, .feature-card, .problem-card, .future-card, .testimonial-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => observer.observe(el));
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   CONTACT FORM
   ============================================ */

function initContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success notification
        showNotification('success', 'Message Sent', 'Thank you for reaching out! We\'ll get back to you soon.');
        
        // Reset form
        form.reset();
    });
}

/* ============================================
   NOTIFICATION SYSTEM
   ============================================ */

function showNotification(type, title, message) {
    const container = document.querySelector('.notification-container');
    
    if (!container) {
        // Create container if it doesn't exist
        const newContainer = document.createElement('div');
        newContainer.className = 'notification-container';
        document.body.appendChild(newContainer);
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    const icons = {
        success: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>',
        warning: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
        danger: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>',
        info: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
    };
    
    notification.innerHTML = `
        <div class="notification-icon ${type}">
            ${icons[type] || icons.info}
        </div>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
        </button>
    `;
    
    container.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto dismiss
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

/* ============================================
   LIVE WEATHER SIMULATION ENGINE
   ============================================ */

function initLiveWeatherSimulation() {
    const weatherData = {
        temperature: 38,
        humidity: 65,
        uvIndex: 8,
        windSpeed: 12,
        personalHeatIndex: 42,
        riskLevel: 'High'
    };

    const updateWeatherDisplay = () => {
        // Random variations
        const tempVariation = (Math.random() - 0.5) * 2;
        const humidityVariation = (Math.random() - 0.5) * 5;
        const uvVariation = Math.floor((Math.random() - 0.5) * 2);
        const windVariation = (Math.random() - 0.5) * 3;

        weatherData.temperature = Math.round((38 + tempVariation) * 10) / 10;
        weatherData.humidity = Math.max(40, Math.min(90, Math.round(65 + humidityVariation)));
        weatherData.uvIndex = Math.max(1, Math.min(11, 8 + uvVariation));
        weatherData.windSpeed = Math.max(5, Math.round(12 + windVariation));

        // Calculate personal heat index
        weatherData.personalHeatIndex = Math.round(
            weatherData.temperature + (weatherData.humidity - 50) * 0.1 + weatherData.uvIndex * 0.5
        );

        // Determine risk level
        if (weatherData.personalHeatIndex >= 45) {
            weatherData.riskLevel = 'Extreme';
        } else if (weatherData.personalHeatIndex >= 38) {
            weatherData.riskLevel = 'High';
        } else if (weatherData.personalHeatIndex >= 32) {
            weatherData.riskLevel = 'Moderate';
        } else {
            weatherData.riskLevel = 'Low';
        }

        // Update hero phone display
        updateHeroPhoneDisplay(weatherData);
    };

    const updateHeroPhoneDisplay = (data) => {
        const tempDisplay = document.querySelector('.screen-temp');
        const statusDisplay = document.querySelector('.screen-status');

        if (tempDisplay) {
            animateValue(tempDisplay, parseFloat(tempDisplay.textContent), data.temperature, 1000, '°');
        }

        if (statusDisplay) {
            statusDisplay.textContent = data.riskLevel;
            statusDisplay.style.color = getRiskColor(data.riskLevel);
        }
    };

    const getRiskColor = (risk) => {
        const colors = {
            'Low': '#10B981',
            'Moderate': '#F59E0B',
            'High': '#EF4444',
            'Extreme': '#DC2626'
        };
        return colors[risk] || '#10B981';
    };

    // Update every 5 seconds
    setInterval(updateWeatherDisplay, 5000);
    updateWeatherDisplay();
}

/* ============================================
   INTERACTIVE HEAT INDEX CALCULATOR
   ============================================ */

function initInteractiveHeatIndexCalculator() {
    const tempSlider = document.getElementById('temp');
    const humiditySlider = document.getElementById('humidity');
    const ageSlider = document.getElementById('age');
    const activitySelect = document.getElementById('activity');
    const healthSelect = document.getElementById('health');
    const locationSelect = document.getElementById('location');
    const calculateBtn = document.getElementById('calculate-btn');

    const tempValue = document.getElementById('temp-value');
    const humidityValue = document.getElementById('humidity-value');
    const ageValue = document.getElementById('age-value');

    // Update slider values in real-time
    if (tempSlider) {
        tempSlider.addEventListener('input', () => {
            tempValue.textContent = tempSlider.value + '°C';
        });
    }

    if (humiditySlider) {
        humiditySlider.addEventListener('input', () => {
            humidityValue.textContent = humiditySlider.value + '%';
        });
    }

    if (ageSlider) {
        ageSlider.addEventListener('input', () => {
            ageValue.textContent = ageSlider.value + ' years';
        });
    }

    function calculateHeatIndex() {
        const temp = parseInt(tempSlider?.value || 35);
        const humidity = parseInt(humiditySlider?.value || 60);
        const age = parseInt(ageSlider?.value || 30);
        const activity = activitySelect?.value || 'moderate';
        const health = healthSelect?.value || 'healthy';
        const location = locationSelect?.value || 'outdoor-sun';

        // Show loading state
        if (calculateBtn) {
            calculateBtn.innerHTML = '<span class="btn-spinner"></span> Calculating...';
            calculateBtn.disabled = true;
        }

        setTimeout(() => {
            // Calculate heat index
            let heatIndexValue = temp;

            // Humidity adjustment
            if (humidity > 60) {
                heatIndexValue += (humidity - 60) * 0.15;
            }

            // Activity adjustment
            const activityMultiplier = {
                'rest': 0,
                'light': 2,
                'moderate': 4,
                'heavy': 7,
                'intense': 10
            };
            heatIndexValue += activityMultiplier[activity] || 4;

            // Environment adjustment
            const envMultiplier = {
                'indoor': -5,
                'indoor-no-ac': 2,
                'outdoor-shade': 3,
                'outdoor-sun': 5
            };
            heatIndexValue += envMultiplier[location] || 5;

            // Health adjustment
            const healthMultiplier = {
                'healthy': 0,
                'respiratory': 4,
                'cardiac': 5,
                'diabetes': 3,
                'elderly': 4,
                'pregnant': 3
            };
            heatIndexValue += healthMultiplier[health] || 0;

            // Age adjustment
            if (age > 65) heatIndexValue += 3;
            else if (age < 12) heatIndexValue += 4;
            else if (age > 50) heatIndexValue += 2;

            heatIndexValue = Math.round(heatIndexValue);

            // Determine risk and recommendations
            const result = generateRiskAssessment(heatIndexValue, activity, location);
            displayResults(result, heatIndexValue);

            // Reset button
            if (calculateBtn) {
                calculateBtn.innerHTML = 'Calculate Risk';
                calculateBtn.disabled = false;
            }
        }, 1500);
    }

    function generateRiskAssessment(heatIndex, activity, location) {
        let riskLevel, riskClass, riskPercentage;
        let recommendations = {
            action: '',
            hydration: '',
            restDuration: '',
            clothing: '',
            sunExposure: '',
            emergency: ''
        };

        if (heatIndex >= 45) {
            riskLevel = 'Extreme';
            riskClass = 'extreme';
            riskPercentage = 100;
            recommendations = {
                action: 'Seek immediate shelter in air-conditioned space',
                hydration: 'Drink 500ml water immediately, continue every 15 minutes',
                restDuration: 'Rest for at least 30 minutes',
                clothing: 'Light, loose-fitting, light-colored clothing',
                sunExposure: 'Avoid all sun exposure',
                emergency: 'Call emergency services if experiencing dizziness, nausea, or confusion'
            };
        } else if (heatIndex >= 38) {
            riskLevel = 'High';
            riskClass = 'high';
            riskPercentage = 75;
            recommendations = {
                action: 'Move to shade or indoors immediately',
                hydration: 'Drink water every 15-20 minutes',
                restDuration: 'Take breaks every 20-30 minutes',
                clothing: 'Light, breathable clothing',
                sunExposure: 'Limit to 10 minutes maximum',
                emergency: 'Monitor for heat exhaustion symptoms'
            };
        } else if (heatIndex >= 32) {
            riskLevel = 'Moderate';
            riskClass = 'moderate';
            riskPercentage = 50;
            recommendations = {
                action: 'Stay in shaded areas when possible',
                hydration: 'Drink water every 30 minutes',
                restDuration: 'Take breaks every hour',
                clothing: 'Light, comfortable clothing',
                sunExposure: 'Limit to 30 minutes with breaks',
                emergency: 'Stay aware of how you feel'
            };
        } else {
            riskLevel = 'Low';
            riskClass = 'low';
            riskPercentage = 25;
            recommendations = {
                action: 'Normal activities are safe',
                hydration: 'Stay hydrated throughout the day',
                restDuration: 'Normal rest patterns',
                clothing: 'Comfortable clothing for conditions',
                sunExposure: 'Safe with sunscreen',
                emergency: 'No special precautions needed'
            };
        }

        return { riskLevel, riskClass, riskPercentage, recommendations };
    }

    function displayResults(result, heatIndex) {
        const riskStatus = document.getElementById('risk-status');
        const heatIndexDisplay = document.getElementById('heat-index');
        const indicatorBar = document.querySelector('.indicator-bar');
        const actionsList = document.getElementById('actions-list');

        if (riskStatus) {
            riskStatus.textContent = result.riskLevel;
            riskStatus.className = 'result-status ' + result.riskClass;
        }

        if (heatIndexDisplay) {
            animateValue(heatIndexDisplay, 0, heatIndex, 1000, '°');
        }

        if (indicatorBar) {
            indicatorBar.style.width = result.riskPercentage + '%';
        }

        if (actionsList) {
            actionsList.innerHTML = '';
            const recommendations = [
                result.recommendations.action,
                result.recommendations.hydration,
                result.recommendations.restDuration,
                result.recommendations.clothing,
                result.recommendations.sunExposure,
                result.recommendations.emergency
            ].filter(r => r);

            recommendations.forEach((rec, index) => {
                const li = document.createElement('li');
                li.textContent = rec;
                li.style.opacity = '0';
                li.style.transform = 'translateX(-20px)';
                actionsList.appendChild(li);

                setTimeout(() => {
                    li.style.transition = 'all 0.3s ease';
                    li.style.opacity = '1';
                    li.style.transform = 'translateX(0)';
                }, index * 100);
            });
        }
    }

    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateHeatIndex);
    }

    // Auto-calculate on load
    setTimeout(calculateHeatIndex, 500);
}

/* ============================================
   SMART ALERT NOTIFICATION SYSTEM
   ============================================ */

function initSmartAlertSystem() {
    const notificationContainer = document.createElement('div');
    notificationContainer.className = 'notification-container';
    document.body.appendChild(notificationContainer);

    const alertTypes = [
        {
            type: 'extreme-heat',
            title: 'Extreme Heat Warning',
            message: 'Temperature exceeding 45°C. Seek shelter immediately.',
            icon: '⚠️',
            color: '#DC2626'
        },
        {
            type: 'hydrate',
            title: 'Hydration Reminder',
            message: 'Time to drink water! Stay hydrated to prevent heat illness.',
            icon: '💧',
            color: '#3B82F6'
        },
        {
            type: 'uv-critical',
            title: 'UV Index Critical',
            message: 'UV Index at dangerous levels. Apply sunscreen and seek shade.',
            icon: '☀️',
            color: '#F59E0B'
        },
        {
            type: 'move-shade',
            title: 'Move to Shade',
            message: 'Heat index rising. Find a cool, shaded area.',
            icon: '🌳',
            color: '#10B981'
        },
        {
            type: 'safe',
            title: 'Conditions Safe',
            message: 'Heat conditions have improved. Normal activities can resume.',
            icon: '✅',
            color: '#10B981'
        }
    ];

    let notificationHistory = [];

    function showNotification(alert) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.style.borderColor = alert.color;
        notification.innerHTML = `
            <div class="notification-icon" style="color: ${alert.color}">${alert.icon}</div>
            <div class="notification-content">
                <div class="notification-title">${alert.title}</div>
                <div class="notification-message">${alert.message}</div>
            </div>
            <button class="notification-close">&times;</button>
        `;

        notificationContainer.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.classList.add('visible');
        }, 10);

        // Add to history
        notificationHistory.push({
            ...alert,
            timestamp: new Date()
        });

        // Close button
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('visible');
            setTimeout(() => notification.remove(), 300);
        });

        // Auto dismiss after 8 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.classList.remove('visible');
                setTimeout(() => notification.remove(), 300);
            }
        }, 8000);
    }

    // Simulate random alerts
    function triggerRandomAlert() {
        const randomAmount = Math.random();
        if (randomAmount > 0.7) {
            const randomAlert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
            showNotification(randomAlert);
        }
    }

    // Trigger alerts every 15-30 seconds
    setInterval(triggerRandomAlert, 15000 + Math.random() * 15000);

    // Initial alert after 5 seconds
    setTimeout(() => showNotification(alertTypes[0]), 5000);
}

/* ============================================
   APP PREVIEW WITH MULTIPLE SCREENS
   ============================================ */

function initAppPreview() {
    const phoneScreen = document.querySelector('.phone-screen');
    if (!phoneScreen) return;

    // Create bottom navigation
    const bottomNav = document.createElement('div');
    bottomNav.className = 'app-bottom-nav';
    bottomNav.innerHTML = `
        <button class="nav-item active" data-screen="dashboard">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
            </svg>
        </button>
        <button class="nav-item" data-screen="alerts">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
        </button>
        <button class="nav-item" data-screen="map">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
            </svg>
        </button>
        <button class="nav-item" data-screen="family">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
        </button>
        <button class="nav-item" data-screen="profile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
            </svg>
        </button>
    `;

    phoneScreen.appendChild(bottomNav);

    // Screen content templates
    const screens = {
        dashboard: `
            <div class="screen-header">Dashboard</div>
            <div class="screen-body">
                <div class="dashboard-temp">38°C</div>
                <div class="dashboard-status">High Risk</div>
                <div class="dashboard-stats">
                    <div class="stat">
                        <span class="stat-label">Humidity</span>
                        <span class="stat-value">65%</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">UV Index</span>
                        <span class="stat-value">8</span>
                    </div>
                </div>
            </div>
        `,
        alerts: `
            <div class="screen-header">Alerts</div>
            <div class="screen-body">
                <div class="alert-item critical">
                    <span class="alert-icon">⚠️</span>
                    <div class="alert-content">
                        <span class="alert-title">Extreme Heat</span>
                        <span class="alert-time">2 min ago</span>
                    </div>
                </div>
                <div class="alert-item warning">
                    <span class="alert-icon">💧</span>
                    <div class="alert-content">
                        <span class="alert-title">Hydration</span>
                        <span class="alert-time">15 min ago</span>
                    </div>
                </div>
            </div>
        `,
        map: `
            <div class="screen-header">Cool Points</div>
            <div class="screen-body">
                <div class="map-placeholder">
                    <div class="map-marker" style="top: 30%; left: 40%;">📍</div>
                    <div class="map-marker" style="top: 50%; left: 60%;">📍</div>
                    <div class="map-marker" style="top: 70%; left: 30%;">📍</div>
                </div>
            </div>
        `,
        family: `
            <div class="screen-header">Family</div>
            <div class="screen-body">
                <div class="family-item">
                    <span class="family-name">Dad</span>
                    <span class="family-status safe">Safe</span>
                </div>
                <div class="family-item">
                    <span class="family-name">Mom</span>
                    <span class="family-status caution">Caution</span>
                </div>
            </div>
        `,
        profile: `
            <div class="screen-header">Profile</div>
            <div class="screen-body">
                <div class="profile-avatar">👤</div>
                <div class="profile-name">John Doe</div>
                <div class="profile-settings">
                    <div class="setting-item">Notifications</div>
                    <div class="setting-item">Location Sharing</div>
                    <div class="setting-item">Emergency Contacts</div>
                </div>
            </div>
        `
    };

    // Switch screens
    const navItems = bottomNav.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const screenName = item.dataset.screen;
            
            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Animate screen transition
            const currentContent = phoneScreen.querySelector('.screen-content');
            if (currentContent) {
                currentContent.style.opacity = '0';
                currentContent.style.transform = 'translateX(-20px)';
                
                setTimeout(() => {
                    currentContent.innerHTML = screens[screenName];
                    currentContent.style.opacity = '1';
                    currentContent.style.transform = 'translateX(0)';
                }, 200);
            }
        });
    });

    // Initialize with dashboard
    const screenContent = phoneScreen.querySelector('.screen-content');
    if (screenContent) {
        screenContent.innerHTML = screens.dashboard;
        screenContent.style.transition = 'all 0.3s ease';
    }
}

/* ============================================
   FAMILY MODE
   ============================================ */

function initFamilyMode() {
    // Check if family mode section exists
    const familySection = document.querySelector('.family-mode');
    if (!familySection) return;

    const familyMembers = [
        { name: 'Father', age: 45, location: 'Construction Site', risk: 'High', status: 'caution' },
        { name: 'Mother', age: 42, location: 'Home', risk: 'Low', status: 'safe' },
        { name: 'Grandmother', age: 72, location: 'Home', risk: 'Moderate', status: 'caution' },
        { name: 'Child', age: 8, location: 'School', risk: 'Moderate', status: 'caution' }
    ];

    const familyGrid = familySection.querySelector('.family-grid');
    if (!familyGrid) return;

    familyGrid.innerHTML = '';

    familyMembers.forEach((member, index) => {
        const card = document.createElement('div');
        card.className = 'family-card';
        card.innerHTML = `
            <div class="family-card-header">
                <div class="family-avatar">${getFamilyAvatar(member.name)}</div>
                <div class="family-info">
                    <h4>${member.name}</h4>
                    <span class="family-age">${member.age} years old</span>
                </div>
                <span class="family-status ${member.status}">${member.status}</span>
            </div>
            <div class="family-card-body">
                <div class="family-detail">
                    <span class="detail-label">Location</span>
                    <span class="detail-value">${member.location}</span>
                </div>
                <div class="family-detail">
                    <span class="detail-label">Risk Level</span>
                    <span class="detail-value">${member.risk}</span>
                </div>
                <div class="family-detail">
                    <span class="detail-label">Last Updated</span>
                    <span class="detail-value">${index % 2 === 0 ? '2 min ago' : '5 min ago'}</span>
                </div>
            </div>
            <button class="family-details-btn">View Details</button>
        `;

        card.addEventListener('click', () => showFamilyDetails(member));
        familyGrid.appendChild(card);
    });
}

function getFamilyAvatar(name) {
    const avatars = {
        'Father': '👨',
        'Mother': '👩',
        'Grandmother': '👵',
        'Child': '👧'
    };
    return avatars[name] || '👤';
}

function showFamilyDetails(member) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content family-modal">
            <button class="modal-close">&times;</button>
            <div class="modal-header">
                <div class="modal-avatar">${getFamilyAvatar(member.name)}</div>
                <h3>${member.name}</h3>
            </div>
            <div class="modal-body">
                <div class="detail-row">
                    <span class="detail-label">Age</span>
                    <span class="detail-value">${member.age} years</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Current Location</span>
                    <span class="detail-value">${member.location}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Risk Level</span>
                    <span class="detail-value risk-${member.status}">${member.risk}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Health Status</span>
                    <span class="detail-value">Normal</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Last Activity</span>
                    <span class="detail-value">Walking</span>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary">Send Alert</button>
                <button class="btn btn-secondary">View Location</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        modal.classList.add('closing');
        setTimeout(() => modal.remove(), 300);
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('closing');
            setTimeout(() => modal.remove(), 300);
        }
    });
}

/* ============================================
   WORKER SAFETY MODE
   ============================================ */

function initWorkerSafetyMode() {
    const workerSection = document.querySelector('.worker-safety');
    if (!workerSection) return;

    let outdoorTime = 120; // minutes
    let hydrationProgress = 75; // percentage
    let restTimer = 15; // minutes until rest
    let heatExposure = 45; // heat index
    let recoveryTime = 30; // minutes

    const workerDashboard = workerSection.querySelector('.worker-dashboard');
    if (!workerDashboard) return;

    workerDashboard.innerHTML = `
        <div class="worker-stats-grid">
            <div class="worker-stat-card">
                <div class="circular-progress" data-progress="${hydrationProgress}">
                    <svg viewBox="0 0 36 36">
                        <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                        <path class="circle" stroke-dasharray="${hydrationProgress}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                    </svg>
                    <div class="percentage">${hydrationProgress}%</div>
                </div>
                <span class="stat-label">Hydration</span>
            </div>
            <div class="worker-stat-card">
                <div class="countdown-timer" data-time="${restTimer * 60}">
                    <span class="timer-display">${formatTime(restTimer * 60)}</span>
                </div>
                <span class="stat-label">Rest Timer</span>
            </div>
            <div class="worker-stat-card">
                <div class="stat-value-large">${outdoorTime}</div>
                <span class="stat-label">Outdoor Time (min)</span>
            </div>
            <div class="worker-stat-card">
                <div class="stat-value-large risk-high">${heatExposure}°</div>
                <span class="stat-label">Heat Exposure</span>
            </div>
        </div>
        <div class="worker-actions">
            <button class="btn btn-primary" id="log-hydration">Log Hydration</button>
            <button class="btn btn-secondary" id="start-rest">Start Rest</button>
            <button class="btn btn-warning" id="emergency-btn">Emergency</button>
        </div>
    `;

    // Log hydration
    const logHydrationBtn = document.getElementById('log-hydration');
    if (logHydrationBtn) {
        logHydrationBtn.addEventListener('click', () => {
            hydrationProgress = Math.min(100, hydrationProgress + 15);
            updateCircularProgress(hydrationProgress);
            showNotification('Hydration logged! Keep up the good work.', 'success');
        });
    }

    // Start rest
    const startRestBtn = document.getElementById('start-rest');
    if (startRestBtn) {
        startRestBtn.addEventListener('click', () => {
            restTimer = recoveryTime;
            startCountdown(restTimer * 60);
            showNotification('Rest period started. Stay cool!', 'info');
        });
    }

    // Emergency
    const emergencyBtn = document.getElementById('emergency-btn');
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', () => {
            showSOSEmergency();
        });
    }

    function updateCircularProgress(progress) {
        const circle = document.querySelector('.circular-progress .circle');
        const percentage = document.querySelector('.circular-progress .percentage');
        if (circle && percentage) {
            circle.setAttribute('stroke-dasharray', `${progress}, 100`);
            percentage.textContent = `${progress}%`;
        }
    }

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    function startCountdown(seconds) {
        const timerDisplay = document.querySelector('.timer-display');
        if (!timerDisplay) return;

        const interval = setInterval(() => {
            seconds--;
            timerDisplay.textContent = formatTime(seconds);

            if (seconds <= 0) {
                clearInterval(interval);
                showNotification('Rest period complete. Stay hydrated!', 'success');
            }
        }, 1000);
    }
}

/* ============================================
   COOL POINT MAP
   ============================================ */

function initCoolPointMap() {
    const mapSection = document.querySelector('.cool-point-map');
    if (!mapSection) return;

    const coolPoints = [
        { name: 'City Mall', distance: '0.5 km', walkTime: '6 min', hours: '9AM - 10PM', available: true },
        { name: 'Public Library', distance: '0.8 km', walkTime: '10 min', hours: '10AM - 8PM', available: true },
        { name: 'Community Center', distance: '1.2 km', walkTime: '15 min', hours: '8AM - 9PM', available: true },
        { name: 'Shopping Center', distance: '1.5 km', walkTime: '18 min', hours: '10AM - 11PM', available: false },
        { name: 'Park Pavilion', distance: '0.3 km', walkTime: '4 min', hours: '6AM - 8PM', available: true }
    ];

    const mapContainer = mapSection.querySelector('.map-container');
    if (!mapContainer) return;

    mapContainer.innerHTML = `
        <div class="interactive-map">
            <div class="map-background">
                ${coolPoints.map((point, index) => `
                    <div class="map-marker" style="top: ${20 + index * 15}%; left: ${20 + (index % 3) * 25}%;" data-index="${index}">
                        <div class="marker-pin ${point.available ? 'available' : 'unavailable'}"></div>
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="cool-points-list">
            ${coolPoints.map((point, index) => `
                <div class="cool-point-card" data-index="${index}">
                    <div class="point-status ${point.available ? 'available' : 'unavailable'}">
                        ${point.available ? 'Open' : 'Closed'}
                    </div>
                    <h4>${point.name}</h4>
                    <div class="point-details">
                        <span>📍 ${point.distance}</span>
                        <span>🚶 ${point.walkTime}</span>
                        <span>🕐 ${point.hours}</span>
                    </div>
                    <button class="btn btn-sm btn-primary">Get Directions</button>
                </div>
            `).join('')}
        </div>
    `;

    // Marker click handlers
    const markers = mapContainer.querySelectorAll('.map-marker');
    markers.forEach(marker => {
        marker.addEventListener('click', () => {
            const index = marker.dataset.index;
            showCoolPointPopup(coolPoints[index]);
        });
    });

    // Card click handlers
    const cards = mapContainer.querySelectorAll('.cool-point-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const index = card.dataset.index;
            showCoolPointPopup(coolPoints[index]);
        });
    });
}

function showCoolPointPopup(point) {
    const popup = document.createElement('div');
    popup.className = 'map-popup';
    popup.innerHTML = `
        <div class="popup-content">
            <button class="popup-close">&times;</button>
            <h3>${point.name}</h3>
            <div class="popup-details">
                <div class="popup-detail">
                    <span class="detail-icon">📍</span>
                    <span>${point.distance} away</span>
                </div>
                <div class="popup-detail">
                    <span class="detail-icon">🚶</span>
                    <span>${point.walkTime} walk</span>
                </div>
                <div class="popup-detail">
                    <span class="detail-icon">🕐</span>
                    <span>${point.hours}</span>
                </div>
                <div class="popup-detail">
                    <span class="detail-icon">✅</span>
                    <span>${point.available ? 'Available' : 'Currently Closed'}</span>
                </div>
            </div>
            <div class="popup-actions">
                <button class="btn btn-primary">Get Directions</button>
                <button class="btn btn-secondary">Call</button>
            </div>
        </div>
    `;

    document.body.appendChild(popup);

    const closeBtn = popup.querySelector('.popup-close');
    closeBtn.addEventListener('click', () => popup.remove());

    popup.addEventListener('click', (e) => {
        if (e.target === popup) popup.remove();
    });
}

/* ============================================
   SOS EMERGENCY SYSTEM
   ============================================ */

function initSOSSystem() {
    const sosButton = document.querySelector('.sos-button');
    if (!sosButton) return;

    sosButton.addEventListener('click', showSOSEmergency);
}

function showSOSEmergency() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay sos-modal';
    modal.innerHTML = `
        <div class="modal-content emergency-modal">
            <button class="modal-close">&times;</button>
            <div class="emergency-header">
                <div class="emergency-icon">🆘</div>
                <h2>Emergency SOS</h2>
                <p>Select your symptoms</p>
            </div>
            <div class="symptoms-grid">
                <label class="symptom-checkbox">
                    <input type="checkbox" value="dizziness">
                    <span>Dizziness</span>
                </label>
                <label class="symptom-checkbox">
                    <input type="checkbox" value="headache">
                    <span>Headache</span>
                </label>
                <label class="symptom-checkbox">
                    <input type="checkbox" value="rapid-heartbeat">
                    <span>Rapid Heartbeat</span>
                </label>
                <label class="symptom-checkbox">
                    <input type="checkbox" value="confusion">
                    <span>Confusion</span>
                </label>
                <label class="symptom-checkbox">
                    <input type="checkbox" value="nausea">
                    <span>Nausea</span>
                </label>
                <label class="symptom-checkbox">
                    <input type="checkbox" value="heat-exhaustion">
                    <span>Heat Exhaustion</span>
                </label>
                <label class="symptom-checkbox">
                    <input type="checkbox" value="heat-stroke">
                    <span>Heat Stroke</span>
                </label>
            </div>
            <div class="emergency-actions">
                <button class="btn btn-danger" id="emergency-call">Emergency Call</button>
                <button class="btn btn-success" id="safe-status">I'm Safe</button>
            </div>
            <div class="countdown-display" id="emergency-countdown"></div>
        </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => modal.remove());

    const emergencyCall = document.getElementById('emergency-call');
    const safeStatus = document.getElementById('safe-status');
    const countdownDisplay = document.getElementById('emergency-countdown');

    let countdown = 10;

    emergencyCall.addEventListener('click', () => {
        countdownDisplay.textContent = `Calling emergency services in ${countdown}...`;
        const interval = setInterval(() => {
            countdown--;
            countdownDisplay.textContent = `Calling emergency services in ${countdown}...`;
            
            if (countdown <= 0) {
                clearInterval(interval);
                countdownDisplay.textContent = 'Emergency services contacted. Stay calm and stay on the line.';
                emergencyCall.disabled = true;
            }
        }, 1000);
    });

    safeStatus.addEventListener('click', () => {
        modal.remove();
        showNotification('Status updated to Safe. Stay hydrated!', 'success');
    });
}

/* ============================================
   HOW IT WORKS ANIMATION
   ============================================ */

function initHowItWorksAnimation() {
    const timeline = document.querySelector('.timeline');
    if (!timeline) return;

    const steps = timeline.querySelectorAll('.timeline-item');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const index = Array.from(steps).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('active');
                    animateStep(entry.target);
                }, index * 200);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    steps.forEach(step => observer.observe(step));
}

function animateStep(step) {
    const icon = step.querySelector('.timeline-icon');
    const content = step.querySelector('.timeline-content');
    
    if (icon) {
        icon.style.transform = 'scale(1.2)';
        icon.style.boxShadow = '0 0 30px rgba(255, 122, 0, 0.5)';
        
        setTimeout(() => {
            icon.style.transform = 'scale(1)';
            icon.style.boxShadow = '';
        }, 500);
    }

    if (content) {
        content.style.opacity = '0';
        content.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            content.style.transition = 'all 0.5s ease';
            content.style.opacity = '1';
            content.style.transform = 'translateY(0)';
        }, 200);
    }
}

/* ============================================
   TESTIMONIAL CAROUSEL
   ============================================ */

function initTestimonialCarousel() {
    const carousel = document.querySelector('.testimonials-carousel');
    if (!carousel) return;

    const testimonials = carousel.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let autoSlideInterval;

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.style.opacity = i === index ? '1' : '0';
            testimonial.style.transform = i === index ? 'translateX(0)' : 'translateX(100%)';
            testimonial.style.position = i === index ? 'relative' : 'absolute';
        });
    }

    function nextTestimonial() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        showTestimonial(currentIndex);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextTestimonial, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Initialize
    testimonials.forEach((testimonial, i) => {
        testimonial.style.transition = 'all 0.5s ease';
        if (i !== 0) {
            testimonial.style.opacity = '0';
            testimonial.style.transform = 'translateX(100%)';
            testimonial.style.position = 'absolute';
        }
    });

    // Auto slide
    startAutoSlide();

    // Pause on hover
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);

    // Navigation buttons
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
            showTestimonial(currentIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % testimonials.length;
            showTestimonial(currentIndex);
        });
    }
}

/* ============================================
   FAQ ACCORDION
   ============================================ */

function initFAQAccordion() {
    const faqSection = document.querySelector('.faq-section');
    if (!faqSection) return;

    const faqItems = faqSection.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (question && answer) {
            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('open');

                // Close all other items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('open');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = '0';
                    }
                });

                // Toggle current item
                if (!isOpen) {
                    item.classList.add('open');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });
        }
    });
}

/* ============================================
   SCROLL PROGRESS INDICATOR
   ============================================ */

function initScrollProgress() {
    const scrollProgress = document.querySelector('.scroll-progress');
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
}

/* ============================================
   NAVBAR SCROLL EFFECT
   ============================================ */

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ============================================
   MOBILE MENU TOGGLE
   ============================================ */

function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            const spans = mobileToggle.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const spans = mobileToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

/* ============================================
   ANIMATED COUNTERS
   ============================================ */

function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateValue(entry.target, 0, target, 2000);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.problem-card, .feature-card, .future-card, .testimonial-card, .timeline-item, .phone-item, .stat-box, .family-card, .cool-point-card'
    );
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in', 'visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   CONTACT FORM
   ============================================ */

function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // Validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email', 'error');
                return;
            }
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.background = '#10B981';
                showNotification('Message sent successfully!', 'success');
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    contactForm.reset();
                }, 2000);
            }, 1500);
        });
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ============================================
   ACCESSIBILITY
   ============================================ */

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
        
        const modals = document.querySelectorAll('.modal-overlay');
        modals.forEach(modal => modal.remove());
    }
});

/* ============================================
   CONSOLE MESSAGE
   ============================================ */

console.log('%c HARARA V2 ', 'background: linear-gradient(135deg, #FF7A00 0%, #FF4B3E 100%); color: white; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Premium Product Prototype ', 'color: #071A2E; font-size: 14px;');
console.log('%c Built with ❤️ by Team HARARA ', 'color: #FF7A00; font-size: 12px;');
