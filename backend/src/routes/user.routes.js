const express = require('express');
const router = express.Router();

const { findSingleUser } = require('../controllers/user.controller');

// API integration with frontend using req.query
router.get('/single', findSingleUser);

module.exports = router;

