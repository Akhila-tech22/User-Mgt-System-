import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import mongoose from 'mongoose';
const PORT = process.env.PORT;
import adminRoutes from './routes/adminRoutes.js'
import userRoutes from './routes/userRoutes.js'

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongodb connected")

    }catch(error) {
    console.error(error.message);
    process.exit(1);
    }
}
connectDB();
const app = express();

const allowedOrigins = ['http://localhost:5173'];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};

app.use(cors(corsOptions));
app.use("/uploads", express.static("uploads"));
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/admin', adminRoutes)
app.use('/user', userRoutes)
app.listen(PORT, () => {
    console.log("server is running")
})