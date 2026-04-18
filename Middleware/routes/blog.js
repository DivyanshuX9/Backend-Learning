const express = require('express');
const router = express.Router();

// Define routes on router instead of app
router.get('/', (req, res) => {
    res.send('GET request to /blog');
});

router.post('/', (req, res) => {
    res.send('POST request to /blog');
});

module.exports = router; // ✅ export router
