const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

const register = async(req,res)=>{
    const {name,email,password} = req.body;

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await User.create({
        name,
        email,
        password:hashedPassword
    });

    res.json(user);
}

const login = async(req,res)=>{
    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user){
        return res.json({message:"User not found"});
    }

    const isMatch = await bcrypt.compare(password,user.password);

    if(isMatch){
        res.json({message:"Login Successful"});
    }
    else{
        res.json({message:"Invalid Password"});
    }
}

module.exports = {register,login};