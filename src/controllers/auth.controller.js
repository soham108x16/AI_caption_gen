const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

async function registerController(req , res) {
    const {username, password} = req.body;

    const isUserExist = await userModel.findOne({username});

    if(isUserExist) {
        return res.status(400).json({
            message: "User already exists"
        });
    }   
    const newUser = await userModel.create({
        username,
        password : await bcrypt.hash(password, 10)
    });
    const token = jwt.sign({
        id: newUser._id},
        process.env.JWT_SECRET,
        {expiresIn: '1h'});
    
    res.cookie('token', token );

     return res.status(201).json({
        message: "User registered successfully",
        user: newUser , 
        });

}

async function loginController(req , res) {
    const {username, password} = req.body;

    const user = await userModel.findOne(
        {username});

    if(!user) {
        return res.status(400).json({
            message: "Invalid credentials"
        });
    }
   const isValid = await bcrypt.compare(password , user.password);

    if(!isValid) {
        return res.status(400).json({
            message: "Invalid credentials"
        });
    }
    const token = jwt.sign({
        id: user._id},
         process.env.JWT_SECRET,
          {expiresIn: '1h'});
    
    res.cookie('token', token );
    
    return res.status(201).json({
        message: "User loggedIn successfully",
        user , 
        });

}

module.exports = {
    registerController,
    loginController
}