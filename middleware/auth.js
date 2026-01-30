// Authentication Middleware

// Check if user is authenticated
const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }
    req.flash("error", "Silakan login terlebih dahulu");
    res.redirect("/login");
};

// Check if user is NOT authenticated (for login/register pages)
const isGuest = (req, res, next) => {
    if (!req.isAuthenticated()) {
        return next();
    }
    res.redirect("/dashboard");
};

module.exports = { isAuthenticated, isGuest };
