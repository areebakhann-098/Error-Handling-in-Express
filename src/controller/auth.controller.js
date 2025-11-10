import User from "../models/user.model.js";
import {BadRequestError, NotFoundError, UnauthenticatedError} from "../utils/errors.js";

export const register = async (req, res) => {
const { name, email, password} = req.body;

if ( !name || !email || !password ){
    throw new BadRequestError("all fields are required");
}
const user = await User.create({name, email, password});
res.status(201).json({
    message: "user registered successfully", user
})
};

export const login= async(req, res)=>{
    const { email, password}=req.body;

    if(!email || !password){
        throw new BadRequestError("Email and password required");
    }
    const user = await User.findOne({ email });

    if(!user){
        throw new NotFoundError("User not Found");
    }
    if(user.password!=password){
        throw new UnauthenticatedError("invalid credentails");
    }
    res.json({message: "login succesfully"})
};

