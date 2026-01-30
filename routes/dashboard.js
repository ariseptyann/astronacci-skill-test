const express = require("express");
const router = express.Router();
const db = require("../config/database");
const { isAuthenticated } = require("../middleware/auth");
const {
    getMembershipLimits,
    getMembershipLabel,
    getMembershipColor,
} = require("../middleware/membership");

// Dashboard
router.get("/dashboard", isAuthenticated, (req, res) => {
    const limits = getMembershipLimits(req.user.membership_type);
    const totalArticles = db
        .prepare("SELECT COUNT(*) as count FROM articles")
        .get().count;
    const totalVideos = db
        .prepare("SELECT COUNT(*) as count FROM videos")
        .get().count;

    res.render("dashboard", {
        title: "Dashboard",
        user: req.user,
        membershipLabel: getMembershipLabel(req.user.membership_type),
        membershipColor: getMembershipColor(req.user.membership_type),
        limits,
        stats: {
            articlesAccess:
                limits.articles === Infinity
                ? totalArticles
                : Math.min(totalArticles, limits.articles),
            videosAccess:
                limits.videos === Infinity
                ? totalVideos
                : Math.min(totalVideos, limits.videos),
            totalArticles,
            totalVideos,
        },
    });
});

// Profile
router.get("/profile", isAuthenticated, (req, res) => {
    res.render("profile", {
        title: "Profile",
        user: req.user,
        membershipLabel: getMembershipLabel(req.user.membership_type),
        membershipColor: getMembershipColor(req.user.membership_type),
        success: req.flash("success"),
        error: req.flash("error"),
    });
});

// Update Membership
router.post("/profile/upgrade", isAuthenticated, (req, res) => {
    const { membership_type } = req.body;

    if (!["A", "B", "C"].includes(membership_type)) {
        req.flash("error", "Tipe membership tidak valid");
        return res.redirect("/profile");
    }

    db.prepare("UPDATE users SET membership_type = ? WHERE id = ?").run(
        membership_type,
        req.user.id,
    );
    req.flash("success", `Membership berhasil diubah ke Tipe ${membership_type}`);
    res.redirect("/profile");
});

module.exports = router;
