const pool = require("../db");

/*
FOLLOW USER
*/

exports.followUser = async (req, res) => {
  try {
    const followingId = req.params.id;

    const followerId = req.user.id;

    if (Number(followingId) === req.user.id) {
      return res.status(400).json({
        message: "You cannot follow yourself",
      });
    }

    await pool.query(
      `
            INSERT INTO subscriptions
            (follower_id, following_id)
            VALUES ($1, $2)
            ON CONFLICT DO NOTHING
        `,
      [followerId, followingId]
    );

    res.json({
      message: "Subscribed",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Subscription error",
    });
  }
};

/*
UNFOLLOW USER
*/

exports.unfollowUser = async (req, res) => {
  try {
    const followingId = req.params.id;

    await pool.query(
      `
            DELETE FROM subscriptions
            WHERE follower_id = $1
            AND following_id = $2
        `,
      [req.user.id, followingId]
    );

    res.json({
      message: "Unsubscribed",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Unfollow error",
    });
  }
};
