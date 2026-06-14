const serviceService = require('../services/serviceService');

const createService = async (req, res) => {
    try {
        const service = await serviceService.createService(req.user.id, req.body);
        res.status(201).json({
            success: true,
            message: 'Service created successfully',
            data: service
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getAllServices = async (req, res) => {
    try {
        const services = await serviceService.getAllServices();
        res.status(200).json({
            success: true,
            data: services
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getServiceById = async (req, res) => {
    try {
        const service = await serviceService.getServiceById(req.params.id);
        res.status(200).json({
            success: true,
            data: service
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

const getAllSellers = async (req, res) => {
    try {
        const { lat, lng } = req.query;
        const sellers = await serviceService.getAllSellers(lat, lng);
        res.status(200).json({
            success: true,
            data: sellers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllSellers,
    createService,
    getAllServices,
    getServiceById
};
