const express =  require('express')
const userContoller = require("../controllers/userController")
const router = express.Router()

// register
router.post(`/register`,userContoller.registerController)

module.exports = router