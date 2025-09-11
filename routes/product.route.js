import { deleteRouter, getRouter, postRouter, putRouter } from "../controllers/product.controller.js";
import express from "express"
import { authenticate, authorize } from "../AuthMiddleware/Auth.js";
const router = express.Router()

router.get("/",getRouter)
router.post("/",authenticate,authorize("admin"),postRouter) 
router.put("/:id",authenticate,authorize("admin"),postRouter,putRouter)
router.delete("/:id",authenticate,authorize("admin"),deleteRouter)

export default router;