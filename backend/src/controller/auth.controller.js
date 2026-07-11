const { model } = require("mongoose")
const userModel = require("../model/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../model/blacklist.model")


// register constroller

async function register(req,res) {
    try {
        const {username, email, password} = req.body;

        if(!username || !email || !password){
            return res.status(400).json({message:"all credential are required"})
        }
        const userExists = await userModel.findOne({email});

        if(userExists){
            return res.status(400).json({message:"account already with this email"});
        }

        const hash = await bcrypt.hash(password,10);
        const user = await userModel.create({
            username,
            email,
            password:hash
        })

        const token = await jwt.sign(
            {user_id:user._id, email:user.email},
            process.env.JWT_SECREAT,
            {expiresIn:"1d"}
        )

        res.cookie("token", token);

        res.status(200).json({
            message:"User is Sucessfully registered",
            user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
        })
    } catch (error) {
        return res.status(400).send(error.message);
    }
}

// Login controller
async function login(req,res){
    try{
        const {email, password} = req.body;
        const user =await userModel.findOne({email});

        if(!user){
            return res.status(400).json({success:false, message:"user is not registered "});
        }

        const isValidPassword = await bcrypt.compare(password,user.password);

        if(!isValidPassword){
            return res.status(400).json({success:false, message:"Entered password is invalid or email is invalid"});
        }

        const token = await jwt.sign({id:user._id, username:user.username,email:user.email},
            process.env.JWT_SECREAT,
            {expiresIn:"1d"}
        )

        res.cookie("token", token);

        res.status(200).json({success:true, message:"user is loggedIn successfully",



            user: {
            id: user._id,
            username: user.username,
            email: user.email
            }
        });
    }catch(error){
        return res.status(400).json({success:false, message:error.message});
    }
}

// logout controller

async function logout(req,res){
    try{
        const token = req.cookies.token
        if(token){
            await tokenBlacklistModel.create({token})
        }

        res.clearCookie("token")

        res.status(200).json({message:"user logged out successfully"});
    }catch (error) {
        return res.status(400).send(error.message);
    }
}


// current user controller

async function currentUser(req,res){
    try {
        const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: "user details fetched successfully",
        user: {
            id : user._id,
            username: user.username,
            email: user.email
        }
    })
    } catch (error) {
        return res.status(400).send(error.message);
    }
}

module.exports ={register,login,logout,currentUser};