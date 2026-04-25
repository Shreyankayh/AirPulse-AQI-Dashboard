# 🌬️ AirPulse — Real-Time Air Quality Monitoring Dashboard

A responsive, visually stunning Air Quality Index (AQI) monitoring dashboard built with **HTML5, CSS3, Bootstrap 5, JavaScript**, and **Chart.js**. Track real-time pollutant levels across 9 cities with interactive visualizations.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)

---

## 🚀 Features

- **Live AQI Gauge** — SVG arc gauge with animated `stroke-dashoffset` rendering
- **City Selector** — Monitor 9 cities (Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Beijing, London, New York, Tokyo)
- **Pollutant Breakdown** — PM2.5, PM10, NO₂, Ozone with animated progress bars
- **7-Day Trend Charts** — Interactive Chart.js line charts with pollutant filtering
- **Animated Particle Background** — HTML5 Canvas API with `requestAnimationFrame`
- **Glassmorphism UI** — `backdrop-filter: blur()` based modern design
- **Scroll Animations** — Intersection Observer API for performant entry effects
- **AQI Alert System** — Bootstrap Modal + Toast for threshold notifications
- **Fully Responsive** — Mobile-first design with Bootstrap 5 grid

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 (Semantic) |
| Styling | CSS3 + Bootstrap 5 |
| Logic | Vanilla JavaScript (ES6+) |
| Charts | Chart.js 4.x |
| Icons | Bootstrap Icons |
| Fonts | Google Fonts (Outfit, Inter) |

---

## 📂 Project Structure

```
AirPulse/
├── index.html      # Main HTML with semantic structure
├── styles.css      # Custom CSS (glassmorphism, animations, variables)
├── app.js          # Application logic (Canvas, Chart.js, DOM)
└── README.md       # Project documentation
```

---

## ⚡ Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/Shreyankayh/AirPulse-AQI-Dashboard.git
   ```

2. **Open in browser**
   ```bash
   cd AirPulse-AQI-Dashboard
   open index.html
   ```
   Or simply open `index.html` in any modern browser — no build step needed!

---

## 🎯 Key Concepts Demonstrated

- **CSS Custom Properties** — Design token system for consistent theming
- **HTML5 Canvas API** — Animated particle background
- **SVG Manipulation** — Custom gauge with `stroke-dasharray` / `dashoffset`
- **Intersection Observer** — Performant scroll-triggered animations
- **Chart.js Integration** — Dynamic, responsive data visualization
- **Bootstrap 5 Grid** — 12-column responsive layout system
- **Event Delegation** — Efficient DOM event handling

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by [Shreyanka Y H](https://github.com/Shreyankayh)**
