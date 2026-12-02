const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// 1. Standard Web Route (returns plain text)
app.get('/', (req, res) => {
    res.send('Hello World! Your PaaS app is working.');
});

// 2. JSON API Route (returns structured data)
app.get('/api/students', (req, res) => {
    const students = [
        { id: 1, name: 'Ananya', course: 'M.Sc. Computer Science', cloudModel: 'PaaS' },
        { id: 2, name: 'Rohan', course: 'MCA', cloudModel: 'IaaS' },
        { id: 3, name: 'Priya', course: 'M.Tech Cloud Computing', cloudModel: 'SaaS' }
    ];

    res.json(students);
});

app.listen(PORT, () => {
    console.log(`Server running locally on http://localhost:${PORT}`);
});