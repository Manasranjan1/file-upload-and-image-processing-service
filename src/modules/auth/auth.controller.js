import bcrypt from "bcryptjs"
import User from "./user.model.js"
import asyncHandler from "../../utils/asyncHandler.js"
import jwt from "jsonwebtoken"


export const registerUser = asyncHandler(async(req,res) => {
    const {name, email, password} = req.body

    const existingUser = await User.findOne({email})
    if(existingUser){
        return res.status(409).json({
            success:false,
            message:"Email is already registered"
        })
    }

    const hashedPassword = await bcrypt.hash(password,12)

    const user = await User.create({
        name,email,password:hashedPassword
    })

    res.status(201).json({
        success:true,
        message:"User registered successfully",
        data:{
            id:user._id,
            name:user.name,
            email:user.email
        }
    })
})

export const loginUser = asyncHandler(async(req,res) => {
    const {email, password} = req.body

    const user = await User.findOne({email}).select("+password")
    if(!user){
        return res.status(401).json({
            success:false,
            message:"Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    )

    if(!isPasswordValid){
        return res.status(401).json({
            success:false,
            message:"Invalid email or password"
        })
    }

    const accessToken = jwt.sign(
        {userId:user._id},
        process.env.JWT_SECRET,
        {expiresIn : process.env.JWT_EXPIRES_IN || "15m"}
    )
    res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    },
  });

})