const validateRegister = (req, res, next) => {
    const { username, email, password, age } = req.body;

    // Pindahkan logika validasi dari controller ke sini
    if (!username || !email || !password || !age) {
        return res.status(400).json({ message: 'All fields are required (Validated by Middleware)' });
    }

    if (password.length < 8) {
        return res.status(400).json({ message: 'Password must be at least 8 characters (Validated by Middleware)' });
    }

    // Validasi tipe data age (Step 1: Age should be a number)
    if (isNaN(age) || typeof age !== 'number') {
        res.status(400);
        throw new Error('Age must be a valid number');
    }

    // Jika semua OK, panggil next() untuk lanjut ke Controller
    next();
};

module.exports = { validateRegister };