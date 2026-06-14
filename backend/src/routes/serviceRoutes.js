const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, roleMiddleware(['SELLER']), serviceController.createService);
router.get('/', serviceController.getAllServices);
router.get('/sellers', serviceController.getAllSellers);
router.get('/:id', serviceController.getServiceById);

module.exports = router;
