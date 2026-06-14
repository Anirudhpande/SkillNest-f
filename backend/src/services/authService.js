const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const register = async (userData) => {
    const { name, phone, password, role, gender, skills } = userData;

    // Input validation
    if (!name || !name.trim()) {
        throw new Error('Name is required');
    }
    if (!phone || !phone.trim()) {
        throw new Error('Phone number is required');
    }
    if (!password || password.length < 6) {
        throw new Error('Password must be at least 6 characters');
    }
    const validRoles = ['USER', 'SELLER'];
    if (!role || !validRoles.includes(role)) {
        throw new Error('Role must be USER or SELLER');
    }

    const existingUser = await User.findByPhone(phone);
    if (existingUser) {
        throw new Error('User already exists with this phone number');
    }

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    let normalizedGender = gender;
    if (gender) {
        const gLower = gender.trim().toLowerCase();
        if (gLower === 'male') normalizedGender = 'Male';
        else if (gLower === 'female') normalizedGender = 'Female';
        else if (gLower === 'other') normalizedGender = 'Other';
    }

    const newUser = await User.create(name, phone, passwordHash, role, normalizedGender);

    // If seller and skills provided, create services
    if (role === 'SELLER' && skills && skills.length > 0) {
        const Service = require('../models/serviceModel');
        for (const skill of skills) {
            await Service.create(
                newUser.id,
                skill.title,
                skill.title,
                skill.price || 0,
                5
            );
        }
    }

    return newUser;
};

const login = async (phone, password) => {
    if (!phone || !phone.trim()) {
        throw new Error('Phone number is required');
    }
    if (!password) {
        throw new Error('Password is required');
    }

    const user = await User.findByPhone(phone);
    if (!user) {
        throw new Error('Invalid phone or password');
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
        throw new Error('Invalid phone or password');
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
    );

    return {
        user: {
            id: user.id,
            name: user.name,
            phone: user.phone,
            role: user.role
        },
        token
    };
};

module.exports = {
    register,
    login
};
