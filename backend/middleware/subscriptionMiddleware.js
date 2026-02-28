const checkSubscription = (req, res, next) => {
    if (req.user && req.user.subscriptionPlan === 'pro') {
        next();
    } else {
        res.status(403).json({
            message: 'This feature requires a Pro Subscription Plan',
        });
    }
};

export { checkSubscription };
