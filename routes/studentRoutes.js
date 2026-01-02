const express = require('express');
const router = express.Router();

const students = [
    { id: 1, name: 'Arun' },
    { id: 2, name: 'Bala' }
];

router.get('/', (req, res) => {
    res.json(students);
});

module.exports = router;

