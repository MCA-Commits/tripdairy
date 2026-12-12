const express = require('express');
const router = express.Router();
const { subscribeNewsletter } = require('../controllers/miscController');

router.post('/newsletter', subscribeNewsletter);

module.exports = router;
