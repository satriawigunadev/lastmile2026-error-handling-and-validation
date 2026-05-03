const errorHandler = (err, req, res, next) => {
    // Jika status code belum diatur, default ke 500
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode).json({
        message: err.message,
        // Tampilkan stack trace hanya jika di mode development (untuk memudahkan debugging)
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};

module.exports = { errorHandler };