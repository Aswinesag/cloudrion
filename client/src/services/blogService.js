import API from "./api";

export const getBlogs = async () => {
  try {
    const res = await API.get("/blogs");

    console.log("API RESPONSE:", res.data); // 👈 CHECK THIS

    // ✅ Handle different backend structures safely
    if (Array.isArray(res.data)) return res.data;
    if (Array.isArray(res.data.blogs)) return res.data.blogs;
    if (Array.isArray(res.data.data)) return res.data.data;

    return []; // fallback
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
};