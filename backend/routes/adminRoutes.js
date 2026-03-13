import express, { Router } from 'express';
import {adminLogin, fetchData, addData ,editData, deleteData} from '../controllers/adminController.js'
import { authenticateToken } from '../middlewares/authMiddleware.js';
const router = express.Router();


router.post('/login', adminLogin)
router.get('/fetchData', authenticateToken , fetchData)
router.post('/addData', authenticateToken, addData)
router.put('/editData', authenticateToken, editData)
router.delete('/deleteData', authenticateToken , deleteData)

export default router;