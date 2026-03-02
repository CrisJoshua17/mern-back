import express, { Request, Response } from "express";
import dotenv from "dotenv";
import authRouter from "./routes/auth";
import dbConnection from "./database/config";
import cors from "cors";
import { eventsRouter } from "./routes/events";

dotenv.config();


const app = express();

dbConnection();  



///Rutas

// app.get("/", (req: Request, res: Response) => {
//     res.json({ msg: "Hola mundo" });
// });

app.use(cors());

app.use(express.static("public"));

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/events", eventsRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`);
}); 