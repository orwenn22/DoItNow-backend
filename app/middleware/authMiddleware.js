const { getUserByToken } = require('../services/authService');

//if authentification is successful, this will put the token in req.token and the user object in req.user
async function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Missing or invalid Authorization header' });
    }

    const token = authHeader.split(' ')[1];
    const user = await getUserByToken(token);

    if (!user) {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }

    //console.log("performing request as :");
    //console.log(user);
    //console.log(token);

    req.user = user;
    req.token = token;
    next();
}

module.exports = { authenticate };
