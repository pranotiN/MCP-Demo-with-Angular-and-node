const express = require('express');
const fetch = require('node-fetch');
const app = express();
const PORT = 8080;

// Enable CORS for all origins during development
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Content-Length, Accept, Origin');
    res.header('Access-Control-Allow-Credentials', 'true');
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

// Simple NLP for extracting city and date
function extractCityAndDate(query) {
    console.log('Extracting city and date from query:', query);
    let city = null;
    let date = null;

    // Updated city extraction regex with lookahead for date keywords or end of string
    let match = query.match(/(?:in|of|for)\s+([a-zA-Z\s]+?)(?=\s+(?:today|tomorrow|next|on)|\s*$)/i);
    console.log('Regex match result:', match);
    if (match && match[1]) {
        city = match[1].trim();
        console.log('City extracted by regex:', city);
    } else {
        console.log('City not found by regex. Falling back to last word.');
        const words = query.split(/\s+/).filter(word => word.length > 0);
        const stopWords = ['what', 'is', 'the', 'of', 'in', 'a', 'an', 'for', 'how', 'where', 'when', 'which', 'who', 'whom', 'whose', 'temperature', 'weather', 'forecast', 'whether'];
        for (let i = words.length - 1; i >= 0; i--) {
            const word = words[i].toLowerCase();
            if (!stopWords.includes(word)) {
                city = words[i];
                break;
            }
        }
        console.log('City extracted by fallback:', city);
    }

    // Extract date
    if (query.toLowerCase().includes('tomorrow')) {
        date = 'tomorrow';
    } else if (query.toLowerCase().includes('next 7 days') || query.toLowerCase().includes('next week')) {
        date = 'next 7 days';
    } else if (query.match(/on\s+(\d{4}-\d{2}-\d{2})/i)) {
        date = query.match(/on\s+(\d{4}-\d{2}-\d{2})/i)[1];
    } else {
        date = 'today';
    }
    console.log('Date extracted:', date);

    return { city, date };
}

app.get('/api/weather', async (req, res) => {
    const userQuery = req.query.query;

    if (!userQuery) {
        return res.status(400).json({ error: 'Query parameter is required' });
    }

    const { city, date } = extractCityAndDate(userQuery);

    if (!city) {
        console.log('Backend: No city found in query:', userQuery);
        return res.status(404).json({ error: 'Could not find a city in your query.' });
    }

    try {
        // 1. Geocoding: Get lat/lon for the city
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
        const geoData = await geoResponse.json();

        if (!geoData || !geoData.results || geoData.results.length === 0) {
            console.log('Backend: City not found by geocoding:', city);
            return res.status(404).json({ error: `City '${city}' not found.` });
        }

        const { latitude, longitude } = geoData.results[0];

        // 2. Weather: Get weather for the lat/lon based on date
        let weatherApiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}`;

        if (date === 'today') {
            weatherApiUrl += `&current_weather=true`;
        } else if (date === 'tomorrow') {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            const tomorrowStr = tomorrow.toISOString().split('T')[0];
            weatherApiUrl += `&daily=temperature_2m_max,temperature_2m_min,weather_code&start_date=${tomorrowStr}&end_date=${tomorrowStr}`;
        } else if (date === 'next 7 days') {
            const today = new Date();
            const next7Days = new Date();
            next7Days.setDate(next7Days.getDate() + 6); // +6 for 7 days including today
            const todayStr = today.toISOString().split('T')[0];
            const next7DaysStr = next7Days.toISOString().split('T')[0];
            weatherApiUrl += `&daily=temperature_2m_max,temperature_2m_min,weather_code&start_date=${todayStr}&end_date=${next7DaysStr}`;
        } else if (date.match(/^\d{4}-\d{2}-\d{2}$/)) { // Specific date
            weatherApiUrl += `&daily=temperature_2m_max,temperature_2m_min,weather_code&start_date=${date}&end_date=${date}`;
        } else {
            // Fallback to current weather if date is ambiguous
            weatherApiUrl += `&current_weather=true`;
        }

        const weatherResponse = await fetch(weatherApiUrl);
        const weatherData = await weatherResponse.json();

        res.json({ city, date, weatherData });

    } catch (error) {
        console.error('Error fetching weather data:', error);
        res.status(500).json({ error: 'An error occurred while fetching weather data' });
    }
});

app.listen(PORT, () => {
    console.log(`Node.js backend listening on port ${PORT}`);
});
