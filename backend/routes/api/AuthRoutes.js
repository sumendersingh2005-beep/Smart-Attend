const router = require('express').Router();
const register = require('../../controller/auth/register')
const registerT = require('../../controller/auth/Tregister')
const login = require('../../controller/auth/login')
const loginT = require('../../controller/auth/loginT')
const getUser = require('../../controller/auth/getUser')
const Middleware = require('../../middleware/auth')
router.post('/register',register)
router.post('/Tregister',registerT)
router.post('/login',login)
router.post('/loginT',loginT)
router.get('/getUser',Middleware, getUser)
module.exports = router;