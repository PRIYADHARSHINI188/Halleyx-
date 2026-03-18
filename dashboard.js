const router = require("express").Router();
const Dashboard = require("../models/Dashboard");

// GET dashboard layout
router.get("/", async (req, res) => {
    try {
        const data = await Dashboard.findOne();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// SAVE dashboard layout
router.post("/", async (req, res) => {
    try {
        let dashboard = await Dashboard.findOne();

        if (dashboard) {
            dashboard.layout = req.body.layout;
            await dashboard.save();
        } else {
            dashboard = new Dashboard(req.body);
            await dashboard.save();
        }

        res.json(dashboard);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;