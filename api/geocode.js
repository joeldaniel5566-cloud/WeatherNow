
export default async function handler(req, res) {
    const city = req.query.city;

    if (!city || city.trim().length < 3) {
        return res.status(400).json({
            message: "Enter at least 3 characters"
        });
    }

    const API_KEY = process.env.OPENWEATHER_API_KEY;

    try {
        // Get matching cities
        const geoResponse = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=5&appid=${API_KEY}`
        );

        if (!geoResponse.ok) {
            return res.status(geoResponse.status).json({
                message: "Unable to search cities"
            });
        }

        const locations = await geoResponse.json();

        // Check which cities have weather data
        const checks = await Promise.all(
            locations.map(async (location) => {
                try {
                    const weatherResponse = await fetch(
                        `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=${API_KEY}`
                    );

                    return weatherResponse.ok ? location : null;

                } catch {
                    return null;
                }
            })
        );

        // Return only cities with available weather
        const validCities = checks.filter(Boolean);

        return res.status(200).json(validCities);

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch city suggestions"
        });
    }
}
