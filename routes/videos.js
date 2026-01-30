const express = require("express");
const router = express.Router();
const db = require("../config/database");
const { isAuthenticated } = require("../middleware/auth");
const { getMembershipLimits } = require("../middleware/membership");

// Videos List
router.get("/videos", isAuthenticated, (req, res) => {
    const limits = getMembershipLimits(req.user.membership_type);
    const allVideos = db
        .prepare("SELECT * FROM videos ORDER BY created_at DESC")
        .all();

    const accessibleCount = Math.min(allVideos.length, limits.videos);
    const videos = allVideos.slice(
        0,
        limits.videos === Infinity ? allVideos.length : limits.videos,
    );
    const lockedVideos = allVideos.slice(
        limits.videos === Infinity ? allVideos.length : limits.videos,
    );

    res.render("videos", {
        title: "Video",
        videos,
        lockedVideos,
        totalVideos: allVideos.length,
        accessibleCount,
        limit: limits.videos === Infinity ? "Unlimited" : limits.videos,
        isUnlimited: limits.videos === Infinity,
    });
});

// Single Video
router.get("/videos/:id", isAuthenticated, (req, res) => {
    const limits = getMembershipLimits(req.user.membership_type);
    const allVideos = db
        .prepare("SELECT id FROM videos ORDER BY created_at DESC")
        .all();

    // Check if video is within user's limit
    const videoIndex = allVideos.findIndex(
        (v) => v.id === parseInt(req.params.id),
    );

    if (videoIndex === -1) {
        req.flash("error", "Video tidak ditemukan");
        return res.redirect("/videos");
    }

    if (limits.videos !== Infinity && videoIndex >= limits.videos) {
        req.flash("error", "Upgrade membership untuk mengakses video ini");
        return res.redirect("/videos");
    }

    const video = db
        .prepare("SELECT * FROM videos WHERE id = ?")
        .get(req.params.id);

    res.render("video-detail", {
        title: video.title,
        video,
    });
});

module.exports = router;
