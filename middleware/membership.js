// Membership Access Control Middleware

const MEMBERSHIP_LIMITS = {
    A: { articles: 3, videos: 3 },
    B: { articles: 10, videos: 10 },
    C: { articles: Infinity, videos: Infinity },
};

const getMembershipLimits = (membershipType) => {
    return MEMBERSHIP_LIMITS[membershipType] || MEMBERSHIP_LIMITS["A"];
};

const getMembershipLabel = (membershipType) => {
    const labels = {
        A: "Basic",
        B: "Standard",
        C: "Premium",
    };
    return labels[membershipType] || "Basic";
};

const getMembershipColor = (membershipType) => {
    const colors = {
        A: "bg-gray-500",
        B: "bg-blue-500",
        C: "bg-gradient-to-r from-yellow-400 to-orange-500",
    };
    return colors[membershipType] || "bg-gray-500";
};

// Middleware to add membership info to response locals
const attachMembershipInfo = (req, res, next) => {
    if (req.user) {
        const limits = getMembershipLimits(req.user.membership_type);
        res.locals.membershipLimits = limits;
        res.locals.membershipLabel = getMembershipLabel(req.user.membership_type);
        res.locals.membershipColor = getMembershipColor(req.user.membership_type);
    }
    next();
};

module.exports = {
    MEMBERSHIP_LIMITS,
    getMembershipLimits,
    getMembershipLabel,
    getMembershipColor,
    attachMembershipInfo,
};
