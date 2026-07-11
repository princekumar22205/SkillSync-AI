const express = require("express");
const cookieParser = require("cookie-parser")
const app = express();
const cors =  require("cors")

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(express.json());
app.use(cookieParser())


app.use("/api/auth",require("./routes/auth"))
app.use("/api/interview",require("./routes/interview.routes"))

module.exports = app