const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
// 1. Import your post database model
const Post = require("./model/post.model"); 

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Make the local uploads folder publicly accessible through a URL path
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Multer Storage Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// 3. Updated POST route to save records to MongoDB asynchronously
app.post("/api/posts", upload.single("image"), async (req, res) => {
  try {
    const { caption } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "No image file uploaded." });
    }

    // Standardize the storage path to a web URL string pattern
    const imageUrl = `/uploads/${file.filename}`;

    // Create a new database entry document block
    const newPost = await Post.create({
      caption,
      imageUrl
    });

    return res.status(201).json({ 
      message: "Post published successfully!",
      data: newPost
    });
  } catch (error) {
    console.error("Database Save Error:", error);
    return res.status(500).json({ message: "Failed to store post record inside database." });
  }
});

// 4. Create a GET route to retrieve all saved posts for your future home feed view
app.get("/api/posts", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }); // Newest posts appear first
    return res.status(200).json(posts);
  } catch (error) {
    console.error("Fetch Error:", error);
    return res.status(500).json({ message: "Failed to fetch posts feed database records." });
  }
});

module.exports = app;
