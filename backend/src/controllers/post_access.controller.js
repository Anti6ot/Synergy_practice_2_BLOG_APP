const pool = require('../db');

exports.grantAccess = async (req, res) => {

    try {

        const { postId, userId } = req.body;

        // Проверяем пост
        const postResult = await pool.query(`
            SELECT *
            FROM posts
            WHERE id = $1
        `, [postId]);

        if (postResult.rows.length === 0) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        const post = postResult.rows[0];

        // Только автор может выдавать доступ
        if (post.author_id !== req.user.id) {
            return res.status(403).json({
                message: 'Forbidden'
            });
        }

        await pool.query(`
            INSERT INTO post_access
            (user_id, post_id)
            VALUES ($1, $2)
            ON CONFLICT DO NOTHING
        `, [userId, postId]);

        res.json({
            message: 'Access granted'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Grant access error'
        });
    }
};