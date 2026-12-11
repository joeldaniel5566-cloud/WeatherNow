
export default async function handler(req, res) {
    const city = req.query.city;

    if (!city) {
        return res.status(400).json({
            message: "City is required"
        });
    }

    const API_KEY = process.env.OPENWEATHER_API_KEY;

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        return res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch forecast data"
        });
    }
}
