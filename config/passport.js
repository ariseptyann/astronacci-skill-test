const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const FacebookStrategy = require("passport-facebook").Strategy;
const bcrypt = require("bcryptjs");
const db = require("./database");

// Serialize user for session
passport.serializeUser((user, done) => {
    done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser((id, done) => {
    try {
        const user = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
        done(null, user);
    } catch (err) {
        done(err, null);
    }
});

// Local Strategy
passport.use(
    new LocalStrategy({ usernameField: "email" }, (email, password, done) => {
        try {
            const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

            if (!user) {
                return done(null, false, { message: "Email tidak ditemukan" });
            }

            if (!user.password) {
                return done(null, false, {
                    message: "Akun ini menggunakan login sosial media",
                });
            }

            const isMatch = bcrypt.compareSync(password, user.password);
            if (!isMatch) {
                return done(null, false, { message: "Password salah" });
            }

            return done(null, user);
        } catch (err) {
            return done(err);
        }
    }),
);

// Google Strategy
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(
        new GoogleStrategy(
            {
                clientID: process.env.GOOGLE_CLIENT_ID,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                callbackURL: process.env.GOOGLE_CALLBACK_URL,
            },
            (accessToken, refreshToken, profile, done) => {
                try {
                    let user = db
                        .prepare(
                            "SELECT * FROM users WHERE provider = ? AND provider_id = ?",
                        )
                        .get("google", profile.id);

                    if (!user) {
                        // Check if email already exists
                        const existingUser = db
                            .prepare("SELECT * FROM users WHERE email = ?")
                            .get(profile.emails[0].value);

                        if (existingUser) {
                            // Link account
                            db.prepare(
                                "UPDATE users SET provider = ?, provider_id = ?, avatar = ? WHERE id = ?",
                            ).run(
                                "google",
                                profile.id,
                                profile.photos[0]?.value,
                                existingUser.id,
                            );
                            user = db
                                .prepare("SELECT * FROM users WHERE id = ?")
                                .get(existingUser.id);
                        } else {
                            // Create new user
                            const result = db
                                .prepare(
                                    "INSERT INTO users (name, email, provider, provider_id, avatar, membership_type) VALUES (?, ?, ?, ?, ?, ?)",
                                )
                                .run(
                                    profile.displayName,
                                    profile.emails[0].value,
                                    "google",
                                    profile.id,
                                    profile.photos[0]?.value,
                                    "A",
                                );

                            user = db
                                .prepare("SELECT * FROM users WHERE id = ?")
                                .get(result.lastInsertRowid);
                        }
                    }

                    return done(null, user);
                } catch (err) {
                    return done(err);
                }
            },
        ),
    );
}

// Facebook Strategy
if (process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET) {
    passport.use(
        new FacebookStrategy(
            {
                clientID: process.env.FACEBOOK_APP_ID,
                clientSecret: process.env.FACEBOOK_APP_SECRET,
                callbackURL: process.env.FACEBOOK_CALLBACK_URL,
                profileFields: ["id", "displayName", "email", "photos"],
            },
            (accessToken, refreshToken, profile, done) => {
                try {
                    let user = db
                        .prepare(
                            "SELECT * FROM users WHERE provider = ? AND provider_id = ?",
                        )
                        .get("facebook", profile.id);

                    if (!user) {
                        const email =
                            profile.emails?.[0]?.value || `${profile.id}@facebook.com`;
                        const existingUser = db
                            .prepare("SELECT * FROM users WHERE email = ?")
                            .get(email);

                        if (existingUser) {
                            db.prepare(
                                "UPDATE users SET provider = ?, provider_id = ?, avatar = ? WHERE id = ?",
                            ).run(
                                "facebook",
                                profile.id,
                                profile.photos?.[0]?.value,
                                existingUser.id,
                            );
                            user = db
                                .prepare("SELECT * FROM users WHERE id = ?")
                                .get(existingUser.id);
                        } else {
                            const result = db
                                .prepare(
                                    "INSERT INTO users (name, email, provider, provider_id, avatar, membership_type) VALUES (?, ?, ?, ?, ?, ?)",
                                )
                                .run(
                                    profile.displayName,
                                    email,
                                    "facebook",
                                    profile.id,
                                    profile.photos?.[0]?.value,
                                    "A",
                                );

                            user = db
                                .prepare("SELECT * FROM users WHERE id = ?")
                                .get(result.lastInsertRowid);
                        }
                    }

                    return done(null, user);
                } catch (err) {
                    return done(err);
                }
            },
        ),
    );
}

module.exports = passport;
