const { User, Session } = require('../models');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

const SALT_ROUNDS = 10;

/**
 * Find the user associated with a session token.
 * @param {string} token - The session token
 * @returns {Promise<User|null>} - The user if found and session valid, otherwise null
 */
async function getUserByToken(token) {
    if (!token) return null;

    const session = await Session.findOne({
        where: { sessionToken: token },
        include: [{ model: User, as: 'user' }],
    });

    //no session found
    if (!session) return null;

    //check expiry date? (re-edd expiresAt if we want to do this)
    //if (session.expiresAt && session.expiresAt < new Date()) {
    //    // Session expired — you could delete it here if desired
    //    await session.destroy();
    //    return null;
    //}

    return session.user;
}

/**
 * Register a new user.
 * @param {Object} userData
 * @param {string} userData.userName
 * @param {string} userData.userEmail
 * @param {string} userData.userPassword
 * @returns {Promise<User>}
 */
async function registerUser({ userName, userEmail, userPassword }) {
    //check if email already exists
    const existing = await User.findOne({ where: { userEmail } });
    if (existing) {
        throw new Error('Email already registered');
    }

    //hash the password before saving
    const hashedPassword = await bcrypt.hash(userPassword, SALT_ROUNDS);

    //create user
    const user = await User.create({
        userName,
        userEmail,
        userPassword: hashedPassword,
    });

    return user;
}

/**
 * Log in an existing user and create a session token.
 * @param {string} userEmail
 * @param {string} userPassword
 * @returns {Promise<string>} - The session token
 */
async function loginUser(userEmail, userPassword) {
    const user = await User.findOne({ where: { userEmail } });

    if (!user) {
        throw new Error('Invalid email or password');
    }

    //compare password
    const isMatch = await bcrypt.compare(userPassword, user.userPassword);
    if (!isMatch) {
        throw new Error('Invalid email or password');
    }

    //generate session token
    const token = uuidv4();

    //define expiry (7 days?)
    //const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await Session.create({
        userId: user.userId,
        sessionToken: token,
        //expiresAt,
    });

    return token;
}

module.exports = {getUserByToken, loginUser, registerUser};