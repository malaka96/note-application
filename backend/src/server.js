import express from "express";
//const express = require("express");
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// connectDB();

app.use(express.json());

// //custom middleware
// app.use((req,res,next)=>{
//     console.log(`req method is ${req.method} & req url is ${req.url}`);
//     next();
// });

app.use(rateLimiter);

app.use("/api/notes", notesRoutes);

// app.get("/api/notes", (req,res) => {
//     res.status(200).json("you got 3 notes");
// });

// app.post("/api/notes", (req, res) => {
//     res.status(201).json({message: "Note created successfully"});
// });

// app.put("/api/notes/:id", (req, res) => {
//     res.status(200).json({message: "Note updated successfully"});
// });

// app.delete("/api/notes/:id", (req, res) => {
//     res.status(200).json({message: "Note deleted successfully"});
// });

// app.listen(PORT, () =>{
//     console.log("Server start on PORT ", PORT);
// });

// first connect to the data base and then start listen to the port
connectDB().then(() => {
    app.listen(PORT,() => {
        console.log("Server start on PORT ",PORT);
    })
})

