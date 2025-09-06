import express from "express";
//const express = require("express");
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

connectDB();

app.use(express.json());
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

app.listen(PORT, () =>{
    console.log("Server start on PORT ", PORT);
});


// mongodb+srv://madhubhashana655_db_user:RBsCZIOiJC5jp5XA@cluster0.bmjdkv8.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0