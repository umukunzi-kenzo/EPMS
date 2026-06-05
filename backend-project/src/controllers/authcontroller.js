import bcrypt from "bcrypt";
import  jwt from "jsonwebtoken";
import User from "../models/user.js";
 
 

const generateToken = (id) =>{
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" })
}

class AuthController{
    async register(req, res){
        try {
            const { username, password } = req.body;

            if(!username || !password ){
                return res.status(400).json({message: "All feilds are required" })
            }

            const existingUser =  await User.findOne({username})
            if(existingUser){
                return res.status(401).json({ message: "A user with this username exist already"});
            };

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await User.create({
                username,
                password:hashedPassword,
            });

            res.status(201).json({
                message:"User created succsessfully!",
                _id: user._id,
                username:user.username,
                token: generateToken(user._id),
            })
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }


    async login(req, res){
        try {
            
            const {username, password } = req.body;
        if(!username || !password){
            return res.status(401).json({ message: "All feilds are required" })
        }

        const user = await User.findOne({ username })
        if(!user) {
            return res.status(401).json({ message: "Invalid credentials"})
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(401).json({ message: "Invalid credentials"})
        };

        


        res.status(200).json({
            message:"Login successful",
            id:user._id,
            username:user.username,
            token: generateToken(user._id)
        });
        } catch (error) {
            res.status(500).json({ messsage: error.message });
        }
    }
  
    
    
      
}

export default new AuthController();