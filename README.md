# 🌤 WeatherNow — Weather App
 
A clean, modern weather application built with pure HTML, CSS, and JavaScript.
This is my **4th JavaScript project** as part of my MCA 1st Year portfolio.
 
---
 
## 🖼 Preview
 
![WeatherNow App Screenshot](screenshots/Weather-App-SS1.png)

![WeatherNow App Screenshot](screenshots/Weather-App-SS2.png)
 
> *Search any city and get real-time weather data instantly.*
 
---
 ## 🔗 Live Demo

🚀 Try the app live here:  
https://weather-app-six-murex-71.vercel.app/

> ⚠️ Note: The live demo requires a valid OpenWeatherMap API key to fetch real-time weather data. If the API limit is exceeded or the key becomes inactive, weather results may not load properly.
---
## ✨ Features
 
- 🔍 Search weather by city name
- 🌡 Displays temperature (°C)
- 🌥 Weather condition with dynamic emoji icons
- 💧 Humidity percentage
- 💨 Wind speed (m/s)
- 📅 Current date and time (formatted with Day.js)
- ⏳ Loading spinner while fetching data
- ❌ Error handling for invalid city names
- ⌨️ Press **Enter** key to search
- 📱 Fully responsive — works on mobile screens
- 🎨 Smooth fade-in animation when results load
---
 
## 🛠 Built With
 
| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic markup |
| CSS3 | Styling, animations, responsive design |
| JavaScript (ES6) | Logic, API calls, DOM manipulation |
| [OpenWeatherMap API](https://openweathermap.org/api) | Live weather data |
| [Day.js](https://day.js.org/) | Date and time formatting |
| [Google Fonts — Outfit](https://fonts.google.com/specimen/Outfit) | Typography |
 
---
 
## 📁 Folder Structure
 
```
weather-app/
├── index.html            # Main HTML structure
├── weather-app.css       # All styles and animations
├── weather-app.js        # JavaScript logic and API calls
├── config.js             # Your API key — gitignored, never pushed!
├── config.example.js     # Safe template committed to GitHub
├── .gitignore            # Tells Git to ignore config.js
└── README.md             # Project documentation
```
 
---
 
## 🚀 Getting Started
 
### 1. Clone the repository
 
```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```
 
### 2. Get a free API key
 
1. Sign up at [openweathermap.org](https://openweathermap.org/)
2. Go to **My API Keys** in your account dashboard
3. Copy your alphanumeric API key
> ⏱ Note: New API keys can take up to 10 minutes to activate after signup.
 
### 3. Add your API key
 
Copy the example config file:
 
```bash
cp config.example.js config.js
```
 
Then open `config.js` and paste your key:
 
```js
const API_KEY = "your_api_key_here";  // ← paste your key here
```
 
> 🔒 `config.js` is listed in `.gitignore` so your key is **never pushed to GitHub**.
 
### 4. Run the project
 
Just open `index.html` in your browser — no server or installation needed!
 
```bash
# Or open directly
open index.html
```
 
---
 
## 📖 How It Works
 
1. User types a city name and clicks **Search** (or presses Enter)
2. JavaScript sends a `fetch()` request to the OpenWeatherMap API
3. The API returns a JSON object with weather data
4. JavaScript reads the data and updates the HTML elements
5. CSS animations make the result card fade in smoothly
---
 
## 🌦 Weather Icons Reference
 
The app maps OpenWeatherMap's numeric condition codes to emojis:
 
| Condition | Emoji | Code Range |
|---|---|---|
| Thunderstorm | ⛈️ | 200–232 |
| Drizzle | 🌦️ | 300–321 |
| Rain | 🌧️ | 500–531 |
| Snow | ❄️ | 600–622 |
| Fog / Haze / Mist | 🌫️ | 700–781 |
| Clear Sky | ☀️ | 800 |
| Few Clouds | 🌤️ | 801 |
| Scattered Clouds | ⛅ | 802 |
| Overcast Clouds | ☁️ | 803–804 |
 
---
 
## 💡 What I Learned
 
- Making API calls using the browser's built-in `fetch()` function
- Parsing and using JSON data from a real-world API
- Showing and hiding HTML elements dynamically with JavaScript
- Using CSS `backdrop-filter` for glassmorphism effects
- Writing clean, organised CSS with custom properties (variables)
- Using Day.js for simple date/time formatting
- Making a project responsive for mobile screens
---
 
## 🔮 Future Improvements
 
- [ ] Add a 5-day weather forecast section
- [ ] Toggle between °C and °F
- [ ] Auto-detect user's location using the Geolocation API
- [ ] Save recently searched cities in localStorage
- [ ] Add weather background that changes based on condition
---
 
## 👤 Author
 
**Your Name**
MCA 1st Year Student
 
- GitHub: (https://github.com/itzbalajix)
- LinkedIn:(https://www.linkedin.com/in/balaji-m-131573353/)
---
 
## 📄 License
 
This project is open source and available under the [MIT License](LICENSE).
 
---
 
<p align="center">Built with HTML, CSS & JavaScript &nbsp;·&nbsp; MCA 1st Year Portfolio Project</p>
