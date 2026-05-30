const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {

    const authHeader = req.headers.authorization;

    // Нет токена → продолжаем
    if (!authHeader) {
        return next();
    }

    try {

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

    } catch (error) {

        console.error(
            'Optional auth error:',
            error.message
        );
    }

    next();
};