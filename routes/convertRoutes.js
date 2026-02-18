const express = require('express');
const { convert, reverse } = require('../controllers/convertController');
const router = express.Router();

router.get('/convert', convert);
router.get('/reverse', reverse);   // optional: can be handled client‑side too

module.exports = router;