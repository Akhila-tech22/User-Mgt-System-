import express from 'express';
const router = express.Router();
import { register , login, edit , uploadImg, removeImg} from '../controllers/userController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import upload from "../config/multerConfig.js"

router.post('/register', register)
router.post('/login', login)
router.post('/edit',authenticateToken, edit)
router.post('/uploadImg', authenticateToken, upload.single('image'), uploadImg)
router.post('/removeImg', authenticateToken, removeImg)
export default router;