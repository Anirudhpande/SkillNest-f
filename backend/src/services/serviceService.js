const Service = require('../models/serviceModel');
const User = require('../models/userModel');

const getAllSellers = async (lat, lng) => {
    if (lat && lng) {
        return await User.findAllSellersWithDistance(parseFloat(lat), parseFloat(lng));
    }
    return await User.findAllSellers();
};

const createService = async (sellerId, serviceData) => {
    const { title, description, price, service_radius_km } = serviceData;
    return await Service.create(sellerId, title, description, price, service_radius_km);
};

const getAllServices = async () => {
    return await Service.findAll();
};

const getServiceById = async (id) => {
    const service = await Service.findById(id);
    if (!service) {
        throw new Error('Service not found');
    }
    return service;
};

module.exports = {
    getAllSellers,
    createService,
    getAllServices,
    getServiceById
};
