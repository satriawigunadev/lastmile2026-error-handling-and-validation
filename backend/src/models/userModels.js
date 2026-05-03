const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username cannot be empty'], // Validation Criteria
        unique: true,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true, // Memastikan tidak ada email ganda
        match: [/.+\@.+\..+/, 'Please fill a valid email address'], // Validasi format email
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters long'], // Step 1: Min length
    },
    age: {
        type: Number,
        required: [true, 'Age is required'],
        min: [1, 'Age must be at least 1'], // Tambahan kriteria
        max: [120, 'Age is not realistic']
    }
}, {
    timestamps: true // Otomatis membuat createdAt dan updatedAt
});

module.exports = mongoose.model('User', userSchema);