const Location = require('../models/locationModel');

const updateUserLocation = async (userId, locationData) => {
    const { latitude, longitude } = locationData;
    return await Location.updateUserLocation(userId, latitude, longitude);
};

const updateHomemakerLocation = async (userId, locationData) => {
    const { latitude, longitude, address } = locationData;
    return await Location.updateHomemakerLocation(userId, latitude, longitude, address);
};

const getHomemakerLocation = async (userId) => {
    return await Location.getHomemakerLocation(userId);
};

module.exports = {
    updateUserLocation,
    updateHomemakerLocation,
    getHomemakerLocation
};
