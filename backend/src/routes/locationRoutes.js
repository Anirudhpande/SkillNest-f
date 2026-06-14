const express = require('express');
const router = express.Router();
const locationController = require('../controllers/locationController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

router.post('/user', authMiddleware, locationController.updateUserLocation);
router.post('/homemaker', authMiddleware, roleMiddleware(['SELLER']), locationController.updateHomemakerLocation);
router.get('/homemaker/:id', locationController.getHomemakerLocation);

module.exports = router;
