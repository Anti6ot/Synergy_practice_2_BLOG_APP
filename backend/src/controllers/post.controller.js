const pool = require('../db');

/*
==================================
CREATE POST
==================================
*/

exports.createPost = async (req, res) => {

    try {

        const {
            title,
            content,
            visibility = 'public',
            tags = []
        } = req.body;

        const authorId = req.user.id;

        const result = await pool.query(`
            INSERT INTO posts
            (
                author_id,
                title,
                content,
                visibility
            )
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `, [
            authorId,
            title,
            content,
            visibility
        ]);

        const post = result.rows[0];

        /*
        ==========================
        TAGS
        ==========================
        */

        for (const tagName of tags) {

            let tagResult = await pool.query(`
                SELECT id
                FROM tags
                WHERE name = $1
            `, [tagName]);

            let tagId;

            if (tagResult.rows.length === 0) {

                tagResult = await pool.query(`
                    INSERT INTO tags(name)
                    VALUES($1)
                    RETURNING id
                `, [tagName]);
            }

            tagId = tagResult.rows[0].id;

            await pool.query(`
                INSERT INTO post_tags
                (post_id, tag_id)
                VALUES ($1, $2)
                ON CONFLICT DO NOTHING
            `, [
                post.id,
                tagId
            ]);
        }

        res.status(201).json(post);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Create post error'
        });
    }
};

/*
==================================
GET PUBLIC POSTS
==================================
*/

exports.getPublicPosts = async (req, res) => {
    try {
  
      const result = await pool.query(`
        SELECT
          p.*,
          u.username,
  
          COALESCE(
            ARRAY_AGG(t.name)
            FILTER (WHERE t.id IS NOT NULL),
            '{}'
          ) AS tags
  
        FROM posts p
  
        JOIN users u
          ON u.id = p.author_id
  
        LEFT JOIN post_tags pt
          ON pt.post_id = p.id
  
        LEFT JOIN tags t
          ON t.id = pt.tag_id
  
        WHERE p.visibility = 'public'
  
        GROUP BY
          p.id,
          u.username
  
        ORDER BY p.created_at DESC
      `);
  
      res.json(result.rows);
  
    } catch (error) {
  
      console.error(error);
  
      res.status(500).json({
        message: 'Get posts error'
      });
    }
  };
/*
==================================
GET POSTS BY TAG
==================================
*/

exports.getPostsByTag = async (req, res) => {

    try {
  
      const tag = req.params.tag;
  
      const result = await pool.query(`
        SELECT
          p.*,
          u.username,
  
          ARRAY_REMOVE(
            ARRAY_AGG(DISTINCT t2.name),
            NULL
          ) AS tags
  
        FROM posts p
  
        JOIN users u
          ON u.id = p.author_id
  
        JOIN post_tags pt
          ON pt.post_id = p.id
  
        JOIN tags t
          ON t.id = pt.tag_id
  
        LEFT JOIN post_tags pt2
          ON pt2.post_id = p.id
  
        LEFT JOIN tags t2
          ON t2.id = pt2.tag_id
  
        WHERE
          t.name = $1
          AND p.visibility = 'public'
  
        GROUP BY
          p.id,
          u.username
  
        ORDER BY p.created_at DESC
      `, [tag]);
  
      res.json(result.rows);
  
    } catch (error) {
  
      console.error(error);
  
      res.status(500).json({
        message: 'Tag posts error'
      });
    }
  };

/*
==================================
MY POSTS
==================================
*/

exports.getMyPosts = async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT *
            FROM posts
            WHERE author_id = $1
            ORDER BY created_at DESC
        `, [req.user.id]);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'My posts error'
        });
    }
};

/*
==================================
FEED
==================================
*/

exports.getFeed = async (req, res) => {
    try {
  
      const result = await pool.query(`
        SELECT
          p.*,
          u.username,
  
          COALESCE(
            ARRAY_AGG(t.name)
            FILTER (WHERE t.id IS NOT NULL),
            '{}'
          ) AS tags
  
        FROM posts p
  
        JOIN users u
          ON u.id = p.author_id
  
        JOIN subscriptions s
          ON s.following_id = p.author_id
  
        LEFT JOIN post_tags pt
          ON pt.post_id = p.id
  
        LEFT JOIN tags t
          ON t.id = pt.tag_id
  
        WHERE s.follower_id = $1
          AND p.visibility = 'public'
  
        GROUP BY
          p.id,
          u.username
  
        ORDER BY p.created_at DESC
      `, [req.user.id]);
  
      res.json(result.rows);
  
    } catch (error) {
  
      console.error(error);
  
      res.status(500).json({
        message: 'Feed error'
      });
    }
  };

/*
==================================
GET POST BY ID
==================================
*/

exports.getPostById = async (req, res) => {

    try {

        const postId = req.params.id;

        const result = await pool.query(`
            SELECT p.*, u.username
            FROM posts p
            JOIN users u
              ON u.id = p.author_id
            WHERE p.id = $1
        `, [postId]);

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: 'Post not found'
            });
        }

        const post = result.rows[0];

        /*
        PUBLIC
        */

        if (post.visibility === 'public') {
            return res.json(post);
        }

        /*
        AUTH REQUIRED
        */

        if (!req.user) {

            return res.status(401).json({
                message: 'Authorization required'
            });
        }

        /*
        PRIVATE
        */

        if (post.visibility === 'private') {

            if (post.author_id !== req.user.id) {

                return res.status(403).json({
                    message: 'Access denied'
                });
            }

            return res.json(post);
        }

        /*
        REQUEST
        */

        if (post.visibility === 'request') {

            if (post.author_id === req.user.id) {
                return res.json(post);
            }

            const accessResult = await pool.query(`
                SELECT *
                FROM post_access
                WHERE user_id = $1
                AND post_id = $2
            `, [
                req.user.id,
                post.id
            ]);

            if (accessResult.rows.length === 0) {

                return res.status(403).json({
                    message: 'Access denied'
                });
            }

            return res.json(post);
        }

        return res.status(400).json({
            message: 'Invalid visibility'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};

/*
UPDATE POST
*/

exports.updatePost = async (req, res) => {

    try {

        const postId = req.params.id;

        const {
            title,
            content,
            visibility
        } = req.body;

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

        if (post.author_id !== req.user.id) {

            return res.status(403).json({
                message: 'Forbidden'
            });
        }

        const result = await pool.query(`
            UPDATE posts
            SET
                title = $1,
                content = $2,
                visibility = $3,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $4
            RETURNING *
        `, [
            title,
            content,
            visibility,
            postId
        ]);

        res.json(result.rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Update error'
        });
    }
};

/*
==================================
DELETE POST
==================================
*/

exports.deletePost = async (req, res) => {

    try {

        const postId = req.params.id;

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

        if (post.author_id !== req.user.id) {

            return res.status(403).json({
                message: 'Forbidden'
            });
        }

        await pool.query(`
            DELETE FROM posts
            WHERE id = $1
        `, [postId]);

        res.json({
            message: 'Post deleted'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Delete error'
        });
    }
};

/*
==================================
GRANT ACCESS
==================================
*/

exports.grantAccess = async (req, res) => {

    try {

        const {
            postId,
            userId
        } = req.body;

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
        `, [
            userId,
            postId
        ]);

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