const express = require('express');
const router = express.Router();
const { subscribeNewsletter, submitContactMessage } = require('../controllers/miscController');

router.post('/newsletter', subscribeNewsletter);
router.post('/contact', submitContactMessage);

module.exports = router;
