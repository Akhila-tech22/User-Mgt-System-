import bcrypt from "bcrypt";
import User from "../schema/userSchema.js";
import token from "../config/tokenCreate.js";

export const adminLogin = async (req, res) => {
  try {
    const { email, pass } = req.body;

    if (!email || !pass) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const emailReg =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailReg.test(email)) {
      return res.status(401).json({ message: "Invalid email format" });
    }

    if (pass.length < 8) {
      return res
        .status(401)
        .json({ message: "Password must be at least 8 characters" });
    }

    const findUser = await User.findOne({ email , role : 'admin'});

    if (!findUser) {
      return res.status(401).json({ message: "User not found" });
    }

    const hashPass = await bcrypt.compare(pass, findUser.password);

    if (!hashPass) {
      return res
        .status(401)
        .json({ message: "Password doesn't match" });
    }

    const generatedToken = token(findUser);

    res.status(200).json({
      message: "Login successfully",
      admin: {
        email: findUser.email,
        name: findUser.name,
        role: findUser.role,
      },
      adminToken: generatedToken,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const fetchData = async (req,res) => {
  try{
    const search = req.query.search;
    let user ;
    if(search) {
     user = await User.find({
        name : {$regex : search , $options : "i"}
      })
    } else {
      user = await User.find().sort({ createdAt: -1 });
    }

    res.status(200).json(user)
  }catch(error) {
     console.error(error);
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
}

export const addData = async (req,res) => {
  try{
    const {name , email , pass} =  req.body;
    if(!name || !email || !pass) {
      return res.status(401).json({message : "Something wrong"})
    }
    
     const emailReg =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailReg.test(email)) {
      return res.status(401).json({ message: "Invalid email format" });
    }

    if (pass.length < 8) {
      return res
        .status(401)
        .json({ message: "Password must be at least 8 characters" });
    }

    let isDup = await User.findOne({email : email});
    if(isDup) {
      return res.status(401).json({message : "Duplicate! , Please try another Email id"})
    }
    const hashed = await bcrypt.hash(pass, 10);
    const user = new User({
      name,
      email,
      password : hashed
    })
    await user.save();
    res.status(200).json({message : "User saved successfully", user})
  }catch(error) {
      console.error(error);
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
}

export const editData = async (req,res) => {
  try{
  
    const {id , name , email} = req.body;
    if(!id || !name || !email) {
      return res.status(401).json({message : "Something Missing!"})
    }
     const emailReg =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailReg.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

        const isDup = await User.findOne({email : email , _id : {$ne : id}})
    if(isDup) {
      return res.status(400).json({message : "Duplicate Email!"})
    }

    const user = await User.findByIdAndUpdate( id, {name , email}, {new : true}) // return new doc
       if (!user) {
      return res.status(404).json({ message: "User doesn't exist" });

    }

        return res.status(200).json({
      message: "User updated successfully",
      data: user
    });
  }catch(error) {
       console.log(error);
        return res.status(500).json({
      message: "Server error"
    });
  }
}

export const deleteData = async (req,res) => {
  try{

    const {id} = req.body;

    if(!id) {
      return res.status(400).json({message : "Something Missing!"})
    }

    const user = await User.findByIdAndDelete(id);

    if(!user) {
      return res.status(404).json({message : "User not found!"})
    }

    res.status(200).json({
      message : "User deleted successfully",
      data: user
    });

  }catch(error) {
    console.log(error)
    return res.status(500).json({
      message: "Server error"
    });
  }
}