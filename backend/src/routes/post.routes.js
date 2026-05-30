const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const postController = require("../controllers/post.controller");
const optionalAuth = require("../middleware/optionalAuth.middleware");
/*
PUBLIC ROUTES
*/

// Все публичные посты
router.get("/", postController.getPublicPosts);

// Получить пост по ID
router.get("/:id", optionalAuth, postController.getPostById);

// Посты по тегу
router.get("/tag/:tag", postController.getPostsByTag);

/*
AUTHORIZED ROUTES
*/

// Лента подписок
router.get("/feed/me", authMiddleware, postController.getFeed);
// Мои посты
router.get("/user/me", authMiddleware, postController.getMyPosts);

// Создать пост
router.post("/", authMiddleware, postController.createPost);

// Редактировать пост
router.put("/:id", authMiddleware, postController.updatePost);

// Удалить пост
router.delete("/:id", authMiddleware, postController.deletePost);

// Выдать доступ к request посту
router.post("/grant-access", authMiddleware, postController.grantAccess);

module.exports = router;
