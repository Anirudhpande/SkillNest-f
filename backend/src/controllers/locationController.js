const locationService = require('../services/locationService');

const updateUserLocation = async (req, res) => {
    try {
        const location = await locationService.updateUserLocation(req.user.id, req.body);
        res.status(200).json({
            success: true,
            data: location
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const updateHomemakerLocation = async (req, res) => {
    try {
        const location = await locationService.updateHomemakerLocation(req.user.id, req.body);
        res.status(200).json({
            success: true,
            data: location
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getHomemakerLocation = async (req, res) => {
    try {
        const location = await locationService.getHomemakerLocation(req.params.id);
        res.status(200).json({
            success: true,
            data: location
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    updateUserLocation,
    updateHomemakerLocation,
    getHomemakerLocation
};
