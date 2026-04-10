const express = require("express")
const router = express.Router()
const auth = require("../middleware/authMiddleware")
const verifyAdmin = require("../middleware/verifyAdmin")
const { Signup, Login, Logout, getAllUsers } = require("../Controllers/authController")

router.post("/signup", Signup)
router.post("/login", Login)
router.post("/logout", Logout)
router.get('/profile', auth, (req, res) => {
    res.send({ message: "profile", user: req.user })
})
router.get('/users', auth, verifyAdmin, getAllUsers)  // Admin: see all users

module.exports = router
