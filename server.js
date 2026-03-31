const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb+srv://admin:admin123@cluster0.ruaqwef.mongodb.net/portfolioDB")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

// Schema (structure of data)
const ContactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
});

// Model
const Contact = mongoose.model("Contact", ContactSchema);

// API route
app.post("/contact", async (req, res) => {
    try {
        const newMessage = new Contact(req.body);
        await newMessage.save();
        res.status(201).send("Message Saved ✅");
    } catch (err) {
        res.status(500).send("Error ❌");
    }
});

// Test route (optional)
app.get("/", (req, res) => {
    res.send("Server is running 🚀");
});

// Get all messages
app.get("/messages", async (req, res) => {
    try {
        const messages = await Contact.find();
        res.json(messages);
    } catch (err) {
        res.status(500).send("Error");
    }
});
// Delete message
app.delete("/delete/:id", async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.send("Deleted successfully");
    } catch (err) {
        res.status(500).send("Error");
    }
});

// Admin login (simple)
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});
// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});