const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware for parsing JSON
app.use(express.json());

// Nginx mere-route request dari `/whatsapp/` ke `/` di dalam container ini
app.get('/', (req, res) => {
    res.status(200).json({
        service: 'WhatsApp Engine',
        status: 'healthy',
        message: 'Hello from Node.js!'
    });
});

app.listen(port, () => {
    console.log(`WhatsApp Engine is running on port ${port}`);
});
