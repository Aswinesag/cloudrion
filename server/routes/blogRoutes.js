const express = require("express");
const router = express.Router();

const {
  createBlog,
  getBlogs,
  getBlogById,
  deleteBlog,
} = require("../controllers/blogController");

router.post("/", createBlog);
router.get("/", getBlogs);
router.get("/:id", getBlogById);
router.delete("/:id", deleteBlog);

module.exports = router;