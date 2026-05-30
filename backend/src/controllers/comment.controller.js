const pool = require("../db");

exports.createComment = async (req, res) => {
  try {

    const { content } = req.body;
    const { postId } = req.params;

    const result = await pool.query(
      `
      INSERT INTO comments
      (user_id, post_id, content)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [
        req.user.id,
        postId,
        content
      ]
    );

    res.status(201).json(
      result.rows[0]
    );

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Create comment error"
    });
  }
};

exports.getComments = async (req, res) => {
  try {

    const result = await pool.query(
      `
      SELECT
        c.*,
        u.username
      FROM comments c
      JOIN users u
        ON u.id = c.user_id
      WHERE c.post_id = $1
      ORDER BY c.created_at DESC
      `,
      [req.params.postId]
    );

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Get comments error"
    });
  }
};