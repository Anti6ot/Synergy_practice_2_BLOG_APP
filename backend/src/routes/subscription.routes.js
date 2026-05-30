const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');
const subscriptionController = require("../controllers/subscription.controller");


// Подписаться
router.post("/follow/:id", authMiddleware, subscriptionController.followUser);

// Отписаться
router.delete(
  "/unfollow/:id",
  authMiddleware,
  subscriptionController.unfollowUser
);

module.exports = router;