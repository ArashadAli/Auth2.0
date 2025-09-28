import { User } from "../models/user.model.js";
import { generateTokens } from "../utils/generateTokens.js";
// import {jwt} from "jsonwebtoken"
const signupuser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // console.log("req.body -> : ",req.body)

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists!" });
    }

    const usercreated = await User.create({ name, email, password });
    if (!usercreated) {
      return res.status(500).json({ message: "Server error" });
    }
    return res.status(201).json({ message: "User signup successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


const loginuser = async (req,res) => {
   try {
    
    const {email , password} = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.findOne({email})
    if(!user){
        return res.status(400).json({ message: "user not exists!" })
    }
    const isMatch = await user.isPasswordCorrect(password)
    if(!isMatch){
        return res.status(400).json({ message: "Invalid Credentials" });
    }
    // console.log("after successfully login : ",user)
    const findUser = {
        _id : user._id,
        name:user.name,
        email:user.email
    }
    const {accessToken,refreshToken} = await generateTokens(findUser)
    // console.log("user accesstoken : ",accessToken)
    user.refreshToken = refreshToken
    await user.save({validateBeforeSave:false})
    const loggedinuser = await User.findOne({email}).
    select("-password -refreshToken")
    const options = {
      httpOnly:true, // ye hume functionality deta hai ki humari jo cookie hai wo frontend se change nahi ho sakti hai wo backend se hi change hogi
      secure:false,
      sameSite:"lax"
    }
     return res
     .status(200)
     .cookie("accessToken",accessToken,options)
     .cookie("refreshToken",refreshToken,options)
     .json(
      {
        message:"login successfully",
        user:loggedinuser
      }
     )
   } catch (err) {
    return res.status(500).json({ message: err.message });
   } 
}

const logoutuser = async(req,res) => {
try {
  // console.log("Hey arashad")
    await User.findByIdAndUpdate(
      req.user._id,
      {
        $set:{
          refreshToken:undefined
        }
      },
      {
        new : true
      }
    )
    const options = {
      httpOnly:true,
      secure:false,
      sameSite:"lax"
    }
    return res
    .status(200)
    .clearCookie("accessToken",options)
    .clearCookie("refreshToken",options)
    .json({message:"user logged out"})
} catch (error) {
  // console.log("logout karne pe error aa raha hai")
  return res.status(500).json({message:"error while logout"})
}
}

const sendAuthorizedUser = async (req,res) => {
try {
    if(!req.user){
      return res.status(401).json({ message: "Not Authorized" })
    }
    const realUser = await User.findById(req.user._id).select("-password -refreshToken");
  
    // console.log("real user : ",realUser)
    if(!realUser){
      return res.status(401).json({ message: "Not Authorized" })
    }
    return res.json(
        {
          message:"login successfully",
          user:realUser
        })
} catch (error) {
  // console.log("hii")
  return res.status(401).json({message:"Checking the user error"})
}
}

export {signupuser,loginuser,logoutuser,sendAuthorizedUser}