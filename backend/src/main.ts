import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { logger } from "./utils/logger/logger.js";

dotenv.config();
const app = express();

const port = process.env.PORT || 5000;

app.use(helmet.crossOriginResourcePolicy({policy: "cross-origin"}));
app.use(cors({
    credentials: true,
    allowedHeaders: ["Authorization","Content-Type"],
    origin: process.env.FRONTEND_URL || "http://localhost:3000"
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(morgan("combined",{
    stream: {write: (message:string) => logger.info(message.trim())}
}));

app.get("/",(req,res) => {
    res.send({message: "Welcome to IntegraFi - Your AI Financial Guide"});
});

const server = app.listen(port, () => {
    logger.info(`Listening at http://localhost:${port}`);
});

server.on("error",(error) => {
    logger.error(`Error starting server: ${error}`);
});