import express from 'express';
import { getPost, createPost, deletePost } from '../controllers/post-controller';

const router = express.Router()

router.get('/posts', getPost)
router.post('/posts', createPost)
router.post('/delete/:id', deletePost)

export default router