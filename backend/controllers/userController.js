import bcrypt from "bcrypt";
import User from "../schema/userSchema.js";
import token from "../config/tokenCreate.js";


export const register = async (req,res) => {
    try{
        const {name , email ,pass} = req.body;
        if(!name || !email || !pass) {
            return res.status(400).json({message : "Something Wrong!"})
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

    const nameRegex = /^[a-zA-Z\s-]+$/;
    if(!nameRegex.test(name)) {
        return res.status(401).json({message : 'Invalid Name Format'})
    }

    const isDup = await User.findOne({email});
    if(isDup) {
         return res.status(401).json({message : 'Already have account in this email'})
    }   

    const hasPass = await bcrypt.hash(pass, 10);

    const user = new User({
        name,
        email,
        password : hasPass
    })
    
    await user.save();

    const generatedToken = token(user)
    res.status(200).json({message : "Register sucessfully",
        user : {
            name : user.name,
            email : user.email,
             _id: user._id,
             image : user.image
        },
        userToken : generatedToken
    })

    }catch(error){
        console.error(error);
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });

    }
}

export const login = async (req,res) => {
    try{
        const {email ,pass} = req.body;
        if(!email || !pass) {
            return res.status(400).json({message : "Something Missing!"})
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

    const findUser = await User.findOne({email});
    if(!findUser) {
        return res.status(401).json({message : "User not found!"})
    }
    const isHas = await bcrypt.compare(pass, findUser.password);
    if(!isHas) {
        return res.status(401).json({message : "Password is incorrect!"})
    }
    const generatedToken = token(findUser);
    res.status(200).json({message : "Login Successfully" , 
        user : {
            email : findUser.email,
            name : findUser.name,
             _id: findUser._id,
             image : findUser.image  
        },
        userToken : generatedToken
    })

    }catch(error) {
        console.error(error);
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });

    
    }
}

export const edit = async (req,res) => {
    try{
        const {name, email , id} = req.body;
        console.log(req.body)
        if(!name || !email || !id) {
             return res.status(400).json({message : "Something Wrong"})
        }

         const emailReg =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailReg.test(email)) {
      return res.status(401).json({ message: "Invalid email format" });
    }

     const nameRegex = /^[a-zA-Z\s-]+$/;
    if(!nameRegex.test(name)) {
        return res.status(401).json({message : 'Invalid Name Format'})
    }

    const isDup = await User.findOne({email : email , _id : {$ne : id}})
    if(isDup) {
        return res.status(401).json({message : "This Email already Exist"})
    }

    const user = await User.findByIdAndUpdate(id , {name , email}, {new : true})
        if(!user) {
        return res.status(404).json({message : "User doesn't exist"})
    }

      return res.status(200).json({
      message: "User updated successfully",
      user,

      });

    }catch(error) {
               console.log(error);
        return res.status(500).json({
      message: "Server error"
    });


    }
}

export const uploadImg = async (req,res) => {
 try{

   if(!req.file){
     return res.status(404).json({message:"File Missing!"})
   }

   const imgpath = `/uploads/${req.file.filename}`
   const id = req.body.id;

   const user = await User.findByIdAndUpdate(
     id,
     {image:imgpath},
     {new:true}
   )

   if(!user){
     return res.status(404).json({message:"User not found!"})
   }

   res.status(200).json({
     message:"Img Upload successfully",
     user
   })

 }catch(error){
   console.log(error);
   return res.status(500).json({
     message:"Server error"
   })
 }
}


export const removeImg = async (req,res) => {
 try{

   const id = req.body.id;

   const user = await User.findByIdAndUpdate(
     id,
     {image:''},
      { returnDocument: "after" }
   )

   if(!user){
     return res.status(404).json({message:"User not found!"})
   }

   res.status(200).json({
     message:"Img removed successfully",
     user
   })

 }catch(error){
   console.log(error);
   return res.status(500).json({
     message:"Server error"
   })
 }
}
