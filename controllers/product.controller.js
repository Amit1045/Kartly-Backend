import mongoose from "mongoose";
import Product from "../models/product.model.js";
import User from "../models/UserAuth.model.js"
import { generateToken } from "../utils/GenerateToken.js";
import bcrypt from "bcryptjs";


export const SignupRouter = async (req, res) => {
    const { fullname, email, password } = req.body;
  
    try {
      if (!fullname || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }
  
      if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }
  
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ message: "Email already exists" });
      }
  
      // hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
  
      const newUser = new User({
        fullname,
        email,
        password: hashedPassword,
      });
  
      await newUser.save();
  
      // generate JWT & set cookie
      generateToken(newUser._id, res);
  
      return res.status(201).json({
        _id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
        role: newUser.role,
      });
    } catch (error) {
      console.log("Error in signup controller:", error.message);
      return res.status(500).json({ message: "Internal Server Error" });
    }
  };


// Login controller
export const LoginRouter = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    // Generate token
    const token = generateToken(user, res);

    // Send token + user info
    res.status(200).json({
      token,role:user.role,
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


export const getRouter = async (req, res) => {
    try {
        const products = await Product.find({})
        res.status(200).json({ success: true, data: products })
    } catch (error) {
        console.log("error in fetching the products:", error.message);
        res.status(404).json({ success: false, data: "Server Error" })
    }
}


export const postRouter = async (req, res) => {
    const product = req.body;
    if (!product.name || !product.price || !product.image) {
        return res.status(400).json({ success: false, message: "please Provide all fields" })
    }
    const newProduct = new Product(product)
    try {
        await newProduct.save();
        res.status(201).json({ success: true, data: newProduct })
    } catch (error) {
        console.log("Error in Create product: ", error.message);
        res.status(500).json({ success: false, message: "server Error" })

    }
}


export const putRouter = async (req, res) => {
    const { id } = req.params;
    const product = req.body;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        res.status(404).json({ success: false, message: "Product id not found" })
    }

    try {
        const productUpdated = await Product.findByIdAndUpdate(id, product, { new: true })
        res.status(200).json({ success: true, data: productUpdated })
    } catch (error) {
        res.status(404).json({ success: false, message: "Product Not found" })
    }
}


export const deleteRouter = async (req, res) => {
    const { id } = req.params;
    try {
        await Product.findByIdAndDelete(id)
        res.status(200).json({ success: true, message: "Product Data Deleted" })
    } catch (error) {
        res.status(404).json({ success: false, message: "Product Not found" })
    }
}