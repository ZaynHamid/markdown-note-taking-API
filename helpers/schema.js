const mongoose = require("mongoose");

const uri = process.env.MONGODB_URI

mongoose.connect(uri)
.then(() => console.log("Connected to MongoDB Atlas"))
.catch(err => console.error("MongoDB connection error:", err));

const notesSchema = new mongoose.Schema({
    title: String,
    content: String,
    image_url: String,
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }
});

const Notes = mongoose.model("Notes", notesSchema, "notes"); 



module.exports = { Notes };