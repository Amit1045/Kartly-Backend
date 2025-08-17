import { deleteRouter, getRouter, postRouter, putRouter } from "../controllers/product.controller.js";
import express from "express"
const router = express.Router()

router.get("/",getRouter)
router.post("/",postRouter) 
router.put("/:id",putRouter)
router.delete("/:id",deleteRouter)

export default router;