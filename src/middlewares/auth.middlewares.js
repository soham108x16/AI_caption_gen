const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');

const authMiddleware = async (req, res, next) => {
       const token = req.cookies.token ; 
         if (!token) {
              return res.status(401).json(
                { message: 'Unautherized access , please login first' });
            }
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                req.user = await userModel.findById(decoded.id).select('-password');
                next();
            } catch (error) {
                return res.status(401).json({ message: 'Invalid token , please Login Again' });
            }
}

module.exports = authMiddleware;
  