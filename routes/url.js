const express = require('express');
const {handleGeneateNeqShortUrl, handelGetAnalytics} = require('../controllers/url');

const router = express.Router();

router.post('/', handleGeneateNeqShortUrl);

router.get('/analytics/:shortId', handelGetAnalytics)

module.exports = router;