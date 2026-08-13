import express from "express";
import dotenv from "dotenv";
import dbConnect from "./config/dbConnect.js";
import { clerkMiddleware } from "@clerk/express";
import cors from "cors";
dotenv.config();

const app = express();
const port = process.env.PORT;
const FRONTEND_URL = process.env.FRONTEND_URL;


app.use(express.json());
app.use(clerkMiddleware());
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true,
}));
app.use(clerkMiddleware());

app.get("/health", (req, res) => {
    res.json({
        status: true,
    })
});

app.listen(port, () => {
    dbConnect();
    console.log(`Server is running on port number: ${port}`);
});
