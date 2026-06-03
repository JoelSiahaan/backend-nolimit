import express from "express"
import { authMiddleware } from "../middleware/authMiddleware.js"
import {
	createPost,
	deletePost,
	getAllPosts,
	getPostById,
	updatePost,
} from "../controller/postController.js"

const router = express.Router()

router.get("/", getAllPosts);
router.get("/:id", getPostById);

router.use(authMiddleware);

router.post("/", createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);


export default router;
