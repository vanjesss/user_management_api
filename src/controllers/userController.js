import pool from "../config/db.js";

export const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileUrl = req.file.path;
    const userId = req.user.id;

    await pool.query(
      "UPDATE users SET avatar_url = $1 WHERE id = $2",
      [fileUrl, userId]
    );

    res.status(200).json({
      message: 'Avatar uploaded successfully',
      url: fileUrl,
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
};