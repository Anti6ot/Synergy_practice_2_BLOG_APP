const express = require("express");
const router = express.Router();

const authMiddleware =
  require("../middleware/auth.middleware");

const commentController =
  require("../controllers/comment.controller");

router.post(
  "/:postId",
  authMiddleware,
  commentController.createComment
);

router.get(
  "/:postId",
  commentController.getComments
);

module.exports = router;