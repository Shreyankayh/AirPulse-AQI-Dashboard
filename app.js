/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║                 AirPulse — app.js                            ║
 * ║   Topics: DOM Canvas API, Data Fetching (Mock API), Chart.js,║
 * ║           Intersection Observer, Event Delegation.           ║
 * ╚══════════════════════════════════════════════════════════════╝
 * 
 * INTERVIEW TIP — "How did you structure your JavaScript?"
 * → "I used the Module Pattern (IIFE or ES6 Modules) to encapsulate
 *    logic, prevent polluting the global scope, and separate concerns:
 *    UI rendering, data fetching, and event handling."
 */

document.addEventListener('DOMContentLoaded', () => {
    // ─────────────────────────────────────────────────────────────────
    // 1. DATA CONFIGURATION & MOCK API
    // ─────────────────────────────────────────────────────────────────
    // In a real app, you'd substitute this with fetch() calls to OpenAQ or WAQI (World Air Quality Index)

    const AQI_THRESHOLDS = [
        { max: 50,  label: 'Good',          color: 'var(--clr-green)', icon: 'bi-emoji-smile',               message: 'Air quality is considered satisfactory, and air pollution poses little or no risk.' },
        { max: 100, label: 'Moderate',      color: 'var(--clr-amber)', icon: 'bi-emoji-expressionless',      message: 'Air quality is acceptable. However, there may be a risk for some people sensitive to air pollution.' },
        { max: 150, label: 'Unhealthy for Sensitive', color: '#f97316', icon: 'bi-emoji-frown',              message: 'Members of sensitive groups may experience health effects. The general public is less likely to be affected.' },
        { max: 200, label: 'Unhealthy',     color: 'var(--clr-rose)',  icon: 'bi-mask',                      message: 'Some members of the general public may experience health effects; sensitive groups may experience more serious effects.' },
        { max: 300, label: 'Very Unhealthy',color: 'var(--clr-purple)',icon: 'bi-exclamation-triangle',      message: 'Health alert: The risk of health effects is increased for everyone.' },
        { max: 500, label: 'Hazardous',     color: '#7f1d1d',          icon: 'bi-exclamation-octagon-fill',  message: 'Health warning of emergency conditions: everyone is more likely to be affected.' }
    ];

    const POLLUTANTS = [
        { id: 'pm25', name: 'PM2.5', unit: 'µg/m³', maxLimit: 250, icon: 'bi-lungs', color: 'var(--clr-purple)' },
        { id: 'pm10', name: 'PM10', unit: 'µg/m³', maxLimit: 430, icon: 'bi-cloud-haze', color: 'var(--clr-amber)' },
        { id: 'no2', name: 'NO2', unit: 'ppb', maxLimit: 200, icon: 'bi-car-front', color: 'var(--clr-rose)' },
        { id: 'o3', name: 'Ozone', unit: 'ppb', maxLimit: 120, icon: 'bi-sun', color: 'var(--clr-cyan)' }
    ];

    const MOCK_CITY_DATA = {
        'delhi':     { name: 'New Delhi', aqi: 284, pm25: 180, pm10: 254, no2: 85, o3: 45 },
        'mumbai':    { name: 'Mumbai', aqi: 142, pm25: 65, pm10: 112, no2: 40, o3: 56 },
        'bangalore': { name: 'Bangalore', aqi: 82, pm25: 28, pm10: 55, no2: 22, o3: 42 },
        'hyderabad': { name: 'Hyderabad', aqi: 118, pm25: 48, pm10: 88, no2: 35, o3: 38 },
        'chennai':   { name: 'Chennai', aqi: 96, pm25: 35, pm10: 68, no2: 28, o3: 52 },
        'beijing':   { name: 'Beijing', aqi: 156, pm25: 80, pm10: 125, no2: 60, o3: 40 },
        'london':    { name: 'London', aqi: 45, pm25: 12, pm10: 20, no2: 15, o3: 30 },
        'newyork':   { name: 'New York', aqi: 52, pm25: 14, pm10: 25, no2: 20, o3: 35 },
        'tokyo':     { name: 'Tokyo', aqi: 68, pm25: 20, pm10: 35, no2: 25, o3: 50 }
    };

    let currentChart = null;

    // ─────────────────────────────────────────────────────────────────
    // 2. CANVAS PARTICLE ANIMATION (Background)
    // ─────────────────────────────────────────────────────────────────
    // Creates a subtle floating particle effect. 
    function initParticles() {
        const canvas = document.getElementById('particleCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        
        let width, height;
        let particles = [];

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        // Particle Class - ES6 feature
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * -0.5 - 0.2; // Move slightly upwards
                this.alpha = Math.random() * 0.5 + 0.1;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Wrap around edges
                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
            }
            draw() {
                ctx.fillStyle = `rgba(100, 116, 139, ${this.alpha})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function createParticles() {
            particles = [];
            // Number of particles depends on screen size (performance optimization)
            const count = Math.floor((window.innerWidth * window.innerHeight) / 15000);
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            // clearRect is more performant than filling a solid color
            ctx.clearRect(0, 0, width, height);
            
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            
            // requestAnimationFrame is the standard for web animations.
            // It runs just before the browser repaints, syncing with screen refresh rate.
            requestAnimationFrame(animate);
        }

        window.addEventListener('resize', () => {
            resize();
            createParticles();
        });

        resize();
        createParticles();
        animate();
    }

    // ─────────────────────────────────────────────────────────────────
    // 3. UI STATE MANAGEMENT & RENDERING
    // ─────────────────────────────────────────────────────────────────
    
    function getStatusForAQI(aqi) {
        return AQI_THRESHOLDS.find(t => aqi <= t.max) || AQI_THRESHOLDS[AQI_THRESHOLDS.length - 1];
    }

    function updateLiveTime() {
        const timeEl = document.getElementById('liveTime');
        if (!timeEl) return;
        
        setInterval(() => {
            const now = new Date();
            timeEl.textContent = now.toLocaleTimeString('en-US', { hour12: false });
        }, 1000);
    }

    // Counter animation for stats (e.g., ticking from 0 to 142)
    function animateCounter(elementId, targetValue, duration = 1500) {
        const el = document.getElementById(elementId);
        if (!el) return;
        
        const startValue = 0;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease-out cubic function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.floor(easeOut * targetValue);
            
            el.textContent = currentCount;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = targetValue;
            }
        }
        
        requestAnimationFrame(update);
    }

    function updateDashboard(cityKey) {
        const data = MOCK_CITY_DATA[cityKey];
        if (!data) return;

        // 1. Update Gauge
        document.getElementById('currentCity').textContent = data.name + ' Live';
        document.getElementById('gaugeNumber').textContent = data.aqi;
        
        const status = getStatusForAQI(data.aqi);
        const badge = document.getElementById('aqiStatusBadge');
        badge.textContent = status.label;
        badge.style.color = status.color;
        badge.style.borderColor = status.color;
        badge.style.backgroundColor = `color-mix(in srgb, ${status.color} 15%, transparent)`;

        document.getElementById('adviceText').textContent = status.message;

        // Animate Gauge SVG Arc
        const arc = document.getElementById('gaugeArc');
        // Max AQI for visual scale is 500. Total dash array is 283.
        const percentage = Math.min(data.aqi / 500, 1);
        const offset = 283 - (283 * percentage);
        // Timeout ensures the transition triggers after initial render
        setTimeout(() => {
            arc.style.strokeDashoffset = offset;
            document.querySelector('#gaugeGrad stop:nth-child(1)').setAttribute('stop-color', status.color);
        }, 100);

        // 2. Render Pollutant Cards
        const grid = document.getElementById('pollutantsGrid');
        grid.innerHTML = ''; // Clear existing

        POLLUTANTS.forEach((pollutant, index) => {
            const value = data[pollutant.id];
            const pct = Math.min((value / pollutant.maxLimit) * 100, 100);
            
            const cardHTML = `
                <div class="col-lg-3 col-md-6 col-12">
                    <div class="pollutant-card" style="animation-delay: ${index * 0.1}s">
                        <div class="d-flex align-items-center justify-content-between">
                            <div class="pollutant-icon" style="background: color-mix(in srgb, ${pollutant.color} 15%, transparent); color: ${pollutant.color}">
                                <i class="bi ${pollutant.icon}"></i>
                            </div>
                            <span class="pollutant-name">${pollutant.name}</span>
                        </div>
                        <div class="pollutant-value">${value}</div>
                        <div class="pollutant-unit">${pollutant.unit}</div>
                        
                        <div class="pollutant-bar-track">
                            <div class="pollutant-bar-fill" id="fill-${pollutant.id}" style="background: ${pollutant.color}"></div>
                        </div>
                    </div>
                </div>
            `;
            grid.insertAdjacentHTML('beforeend', cardHTML);
            
            // Trigger bar fill animation
            setTimeout(() => {
                const fillBar = document.getElementById(`fill-${pollutant.id}`);
                if(fillBar) fillBar.style.width = `${pct}%`;
            }, 300);
        });

        // Trigger Entry Animation via Intersection Observer
        observeCards();
        
        // 3. Update Chart Mock Data
        updateChart(cityKey, 'aqi');
    }

    // ─────────────────────────────────────────────────────────────────
    // 4. CHART.JS INTEGRATION
    // ─────────────────────────────────────────────────────────────────
    function initChart() {
        const ctx = document.getElementById('trendChart');
        if (!ctx) return;
        
        // Setup initial chart structure
        currentChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'AQI Level',
                    data: [],
                    borderColor: '#22d3ee',
                    backgroundColor: 'rgba(34, 211, 238, 0.1)',
                    borderWidth: 3,
                    tension: 0.4, // Smooth curves
                    fill: true,
                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: '#22d3ee',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(11, 18, 36, 0.9)',
                        titleFont: { family: "'Inter', sans-serif" },
                        bodyFont: { family: "'Outfit', sans-serif", size: 14, weight: 'bold' },
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.06)' },
                        ticks: { color: '#64748b', font: { family: "'Inter', sans-serif" } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#64748b', font: { family: "'Inter', sans-serif" } }
                    }
                }
            }
        });
    }

    function updateChart(cityKey, filterType) {
        if (!currentChart) return;
        
        // Generate pseudo-random realistic historic data based on current day
        const currentVal = MOCK_CITY_DATA[cityKey][filterType === 'aqi' ? 'aqi' : filterType];
        
        const pastData = Array.from({length: 6}, () => 
            Math.max(0, currentVal + (Math.random() * 40 - 20))
        ).map(val => Math.round(val));
        
        pastData.push(currentVal); // Today's value
        
        // Update dataset styling based on selection
        let color = '#22d3ee';
        if(filterType !== 'aqi') {
           const p = POLLUTANTS.find(p => p.id === filterType);
           if(p) color = p.color;
        }

        currentChart.data.datasets[0].data = pastData;
        currentChart.data.datasets[0].borderColor = color;
        currentChart.data.datasets[0].backgroundColor = `color-mix(in srgb, ${color} 15%, transparent)`;
        currentChart.data.datasets[0].pointBorderColor = color;
        currentChart.data.datasets[0].label = filterType.toUpperCase();
        
        currentChart.update();
    }

    // ─────────────────────────────────────────────────────────────────
    // 5. INTERSECTION OBSERVER (Scroll Animations)
    // ─────────────────────────────────────────────────────────────────
    // INTERVIEW TIP: "How do you animate elements on scroll efficiently?"
    // → "Using IntersectionObserver rather than listening to window scroll events.
    //    It is asynchronous, non-blocking, and highly performant."
    function observeCards() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Animate once
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.pollutant-card, .feature-card').forEach(card => {
            // Remove visible class to restart animation if injected dynamically
            card.classList.remove('visible'); 
            observer.observe(card);
        });
    }

    // ─────────────────────────────────────────────────────────────────
    // 6. POPULATE STATIC UI ELEMENTS
    // ─────────────────────────────────────────────────────────────────
    function populateAQIScale() {
        const container = document.getElementById('aqiScaleList');
        if (!container) return;
        
        let prevMax = 0;
        AQI_THRESHOLDS.forEach(t => {
            const rangeStr = t.max === 500 ? '>300' : `${prevMax}-${t.max}`;
            const html = `
                <div class="aqi-scale-item">
                    <div class="scale-color-dot" style="background: ${t.color}; box-shadow: 0 0 10px ${t.color}"></div>
                    <div class="scale-range">${rangeStr}</div>
                    <div class="scale-label">${t.label}</div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
            prevMax = t.max + 1;
        });

        const tips = [
            "Keep indoor plants like Aloe Vera and Spider Plant; they act as natural air purifiers.",
            "Avoid active outdoor exercise during peak pollution hours (usually early morning and evening).",
            "Use N95 masks when the AQI exceeds 150 to protect against PM2.5."
        ];
        document.getElementById('dailyTip').textContent = tips[Math.floor(Math.random() * tips.length)];
    }

    function populateFeatures() {
        const features = [
            { icon: 'bi-router', title: 'IoT Sensor Network', desc: 'Global network of thousands of laser-scattering sensors measuring real-time particulate matter.' },
            { icon: 'bi-cpu', title: 'Data Processing', desc: 'Raw sensor arrays push telemetry via WebSockets to our cloud infrastructure for instant aggregation.' },
            { icon: 'bi-bar-chart-steps', title: 'ML Predictions', desc: 'Machine learning algorithms analyze wind vectors and traffic to predict upcoming pollution spikes.' }
        ];
        
        const container = document.getElementById('featureCards');
        if(!container) return;
        
        features.forEach((f, i) => {
            container.insertAdjacentHTML('beforeend', `
                <div class="col-md-4">
                    <div class="feature-card h-100" style="transition-delay: ${i*0.2}s">
                        <div class="feature-icon-wrap bg-primary bg-opacity-10 text-cyan">
                            <i class="bi ${f.icon}"></i>
                        </div>
                        <h5>${f.title}</h5>
                        <p>${f.desc}</p>
                    </div>
                </div>
            `);
        });
    }

    // ─────────────────────────────────────────────────────────────────
    // 7. EVENT LISTENERS
    // ─────────────────────────────────────────────────────────────────
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('mainNav');
        if(window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // City Selector Change
    const citySelect = document.getElementById('citySelect');
    if (citySelect) {
        citySelect.addEventListener('change', (e) => {
            updateDashboard(e.target.value);
        });
    }

    // Chart Filters
    document.querySelectorAll('.chart-filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.chart-filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            updateChart(citySelect.value, e.target.dataset.filter);
        });
    });

    // Alert Modal & Toast Handling
    const alertModal = new bootstrap.Modal(document.getElementById('alertModal'));
    const toastEl = document.getElementById('alertToast');
    const toast = new bootstrap.Toast(toastEl, { delay: 3000 });

    document.getElementById('navAlertBtn').addEventListener('click', () => alertModal.show());
    
    document.getElementById('saveAlertBtn').addEventListener('click', () => {
        alertModal.hide();
        // Show success toast
        toast.show();
    });

    // ─────────────────────────────────────────────────────────────────
    // 8. INITIALIZE APPLICATION
    // ─────────────────────────────────────────────────────────────────
    initParticles();
    updateLiveTime();
    initChart();
    populateAQIScale();
    populateFeatures();
    
    // Kick off data load
    updateDashboard('delhi');
    
    // Animate stats
    setTimeout(() => {
        animateCounter('citiesCount', 840);
        animateCounter('sensorsCount', 12500);
        animateCounter('alertsCount', 342);
    }, 500);

});
