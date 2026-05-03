const User = require('../models/userModels');

// Fungsi untuk Registrasi User
const registerUser = async (req, res, next) => {
    try {
        // 1. Mengambil (mengelola) input dari body request
        const { username, email, password, age } = req.body;

        // 2. Cek apakah user sudah ada (Validasi manual)
        const userExists = await User.findOne({ $or: [{ email }, { username }] });

        if (userExists) {
            const field = userExists.email === email ? 'Email' : 'Username';
            res.status(400);
            throw new Error(`${field} already exists. Please use another one.`);
        }

        // 3. Membuat user baru di database
        const user = await User.create({
            username,
            email,
            password,
            age,
        });

        if (user) {
            // Success Status Code 201 (Created)
            res.status(201).json({
                _id: user._id,
                username: user.username,
                email: user.email,
                age: user.age,
            });
        }
    } catch (error) {
        next(error)
    }
};

module.exports = { registerUser };