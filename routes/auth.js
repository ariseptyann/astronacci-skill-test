const express = require("express");
const router = express.Router();
const passport = require("passport");
const bcrypt = require("bcryptjs");
const db = require("../config/database");
const { isGuest } = require("../middleware/auth");

// Login Page
router.get("/login", isGuest, (req, res) => {
    res.render("login", {
        title: "Login",
        error: req.flash("error"),
        success: req.flash("success"),
        googleEnabled: !!(
            process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
        ),
        facebookEnabled: !!(
            process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET
        ),
    });
});

// Login POST
router.post(
    "/login",
    isGuest,
    passport.authenticate("local", {
        successRedirect: "/dashboard",
        failureRedirect: "/login",
        failureFlash: true,
    }),
);

// Register Page
router.get("/register", isGuest, (req, res) => {
    res.render("register", {
        title: "Register",
        error: req.flash("error"),
        googleEnabled: !!(
            process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
        ),
        facebookEnabled: !!(
            process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET
        ),
    });
});

// Register POST
router.post("/register", isGuest, async (req, res) => {
    try {
        const { name, email, password, password_confirm, membership_type } = req.body;

        // Validation
        if (!name || !email || !password) {
            req.flash("error", "Semua field harus diisi");
            return res.redirect("/register");
        }

        if (password !== password_confirm) {
            req.flash("error", "Password tidak cocok");
            return res.redirect("/register");
        }

        if (password.length < 6) {
            req.flash("error", "Password minimal 6 karakter");
            return res.redirect("/register");
        }

        // Check if email exists
        const existingUser = db
            .prepare("SELECT * FROM users WHERE email = ?")
            .get(email);
        if (existingUser) {
            req.flash("error", "Email sudah terdaftar");
            return res.redirect("/register");
        }

        // Hash password
        const hashedPassword = bcrypt.hashSync(password, 10);

        // Create user
        const validMembership = ["A", "B", "C"].includes(membership_type)
            ? membership_type
            : "A";
        const result = db
            .prepare(
                "INSERT INTO users (name, email, password, membership_type) VALUES (?, ?, ?, ?)",
            )
            .run(name, email, hashedPassword, validMembership);

        // Auto login after register
        const user = db
            .prepare("SELECT * FROM users WHERE id = ?")
            .get(result.lastInsertRowid);
        req.login(user, (err) => {
            if (err) {
                req.flash("success", "Registrasi berhasil! Silakan login.");
                return res.redirect("/login");
            }
            res.redirect("/dashboard");
        });
    } catch (err) {
        console.error(err);
        req.flash("error", "Terjadi kesalahan. Silakan coba lagi.");
        res.redirect("/register");
    }
});

// Google OAuth
router.get(
    "/auth/google",
    passport.authenticate("google", {
        scope: ["profile", "email"],
    }),
);

router.get(
    "/auth/google/callback",
    passport.authenticate("google", {
        successRedirect: "/dashboard",
        failureRedirect: "/login",
        failureFlash: true,
    }),
);

// Facebook OAuth
router.get(
    "/auth/facebook",
    passport.authenticate("facebook", {
        scope: ["email"],
    }),
);

router.get(
    "/auth/facebook/callback",
    passport.authenticate("facebook", {
        successRedirect: "/dashboard",
        failureRedirect: "/login",
        failureFlash: true,
    }),
);

// Logout
router.get("/logout", (req, res) => {
    req.logout((err) => {
        if (err) {
            console.error(err);
        }
        req.flash("success", "Berhasil logout");
        res.redirect("/login");
    });
});

module.exports = router;
