exports.getAllPosts = (req, res) => {
  res.status(200).json({
    success: true,
    data: { message: "Fetching all posts." }
  });
};

exports.getPostById = (req, res) => {
  const { id } = req.params;
  res.status(200).json({
    success: true,
    data: { message: `Fetching post with ID: ${id}` }
  });
};

export const getPosts = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Posts fetched successfully",
    data: []
  });
};