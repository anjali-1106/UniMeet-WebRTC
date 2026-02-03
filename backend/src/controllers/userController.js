import httpStatus from "http-status";
import {User} from "../models/userModel.js";
import bcrypt,{hash} from "bcrypt";
import crypto from "crypto";
import { Meeting } from "../models/meetingModel.js";
const login=async(req,res)=>{
    const {username,password}=req.body;
    if(!username || !password){
        return res.status(400),json({message:"provide above"});
    }
    try{
       const user=await User.findOne({username});
       if(!user){
         return res.status(httpStatus.NOT_FOUND).json({message:"user is not found"});
       }
       if(bcrypt.compare(password,user.password)){
        let token=crypto.randomBytes(20).toString("hex");
        user.token=token;
        
        await user.save();
        return res.status(200).json({token:token});
       }else{
        res.status(401).json({message:"user is invalid"});
       }
    }catch(e){
        return res.status(500).json({message:`Something went wrong ${e}`});
    }
}

const  register=async(req,res)=>{
    const {name,username,password}=req.body;
    try{
       const existingUser=await User.findOne({username});
       if(existingUser){
        return res.status(409).json({message:"user allready register"});
       } 
         const hashedPassword=await bcrypt.hash(password,10);
         const newUser=new User({
            name:name,
            username:username,
            password:hashedPassword
         });
         await newUser.save();
         res.status(201).json({message:"user register"});
    }catch(e){
        res.status(500).json({message:`something went wrong ${e}`})   
    }
}

const getUserHistory=async(req,res)=>{
    const {token}=req.query;
    try{
      const user=await User.findOne({token:token});
      const meeting=await Meeting.find({user_id:user.username})
      res.json(meeting);
    }catch (e){
     res.json({message:`Something went wrong${e}`});
    }
}
const addToHistory=async (req,res)=>{
    const {token,meeting_code}=req.body;

    try{
        const user= await User.findOne({token:token});
        const newMeeting=new Meeting({
            user_id:user.username,
            meetingCode:meeting_code
        })
        await newMeeting.save();
        res.status(httpStatus.CREATED).json({message:"Added code to history"})

    } catch (e){
      res.json({message:`Something went wrong${e}`});
    }
}

export {login,register,getUserHistory,addToHistory} ;