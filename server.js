
const express = require('express');
const path = require('path');

const app = express();

// Use port 8080 locally and the assigned port when deployed
const PORT = process.env.PORT || 8080;

// Serve frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Route 1: Cloud Services API
app.get('/api/services', (req, res) => {
    const services = [
        {
            serviceId: 1,
            serviceName: "Amazon EC2",
            category: "IaaS",
            pricingModel: "Pay-as-you-go"
        },
        {
            serviceId: 2,
            serviceName: "AWS Lambda",
            category: "PaaS",
            pricingModel: "Pay-per-request"
        },
        {
            serviceId: 3,
            serviceName: "Amazon S3",
            category: "IaaS",
            pricingModel: "Pay-per-storage"
        },
        {
            serviceId: 4,
            serviceName: "Google Cloud Run",
            category: "PaaS",
            pricingModel: "Pay-per-use"
        }
    ];

    res.json(services);
});

// Route 2: System Status API
app.get('/api/status', (req, res) => {
    res.json({
        status: "Operational",
        developer: "Bopisha B Krishna",
        environment: "Cloud PaaS"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app;
