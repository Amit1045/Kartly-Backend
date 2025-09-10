import express from "express";
import {SignupRouter,LoginRouter} from "../controllers/product.controller.js"

const router = express.Router()
router.post("/signup",SignupRouter);
router.post("/login",LoginRouter)

export default router