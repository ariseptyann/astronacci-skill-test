const express = require("express");
const router = express.Router();
const db = require("../config/database");
const { isAuthenticated } = require("../middleware/auth");
const { getMembershipLimits } = require("../middleware/membership");

// Articles List
router.get("/articles", isAuthenticated, (req, res) => {
    const limits = getMembershipLimits(req.user.membership_type);
    const allArticles = db
        .prepare("SELECT * FROM articles ORDER BY created_at DESC")
        .all();

    const accessibleCount = Math.min(allArticles.length, limits.articles);
    const articles = allArticles.slice(
        0,
        limits.articles === Infinity ? allArticles.length : limits.articles,
    );
    const lockedArticles = allArticles.slice(
        limits.articles === Infinity ? allArticles.length : limits.articles,
    );

    res.render("articles", {
        title: "Artikel",
        articles,
        lockedArticles,
        totalArticles: allArticles.length,
        accessibleCount,
        limit: limits.articles === Infinity ? "Unlimited" : limits.articles,
        isUnlimited: limits.articles === Infinity,
    });
});

// Single Article
router.get("/articles/:id", isAuthenticated, (req, res) => {
    const limits = getMembershipLimits(req.user.membership_type);
    const allArticles = db
        .prepare("SELECT id FROM articles ORDER BY created_at DESC")
        .all();

    // Check if article is within user's limit
    const articleIndex = allArticles.findIndex(
        (a) => a.id === parseInt(req.params.id),
    );

    if (articleIndex === -1) {
        req.flash("error", "Artikel tidak ditemukan");
        return res.redirect("/articles");
    }

    if (limits.articles !== Infinity && articleIndex >= limits.articles) {
        req.flash("error", "Upgrade membership untuk mengakses artikel ini");
        return res.redirect("/articles");
    }

    const article = db
        .prepare("SELECT * FROM articles WHERE id = ?")
        .get(req.params.id);

    res.render("article-detail", {
        title: article.title,
        article,
    });
});

module.exports = router;
