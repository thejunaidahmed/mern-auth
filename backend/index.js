import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import router from "./routes/auth.route.js";
import cors from "cors";
import cookieParser from "cookie-parser";
dotenv.config()

const app = express();

app.use(express.json())

app.use(cookieParser())

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

const port = process.env.PORT

app.use("/api", router)


app.listen(port, () => {
    connectDB()
    console.log(`Server is running on PORT ${port}`)
})