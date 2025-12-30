const {Router} = require('express');
const {check} = require('express-validator');
const router = Router();

const {createUser, loginUser, revalidateToken} = require('../controllers/auth');
const { validateField } = require('../middlewares/field-validator');
const { validateJWT } = require('../middlewares/jwt-validate');

router.post('/new', [
    check('name','El nombre es obligatorio').not().isEmpty(),
    check('email','El correo es obligatorio').isEmail(),
    check('password','El password debe ser de 6 caracteres').isLength({min: 6}),
    validateField    
    ],
    createUser);

router.post('/', [
    check('email','El correo es obligatorio').isEmail(),
    check('password','El password debe ser de 6 caracteres').isLength({min: 6}),
    validateField
    ],loginUser);

router.get('/renew', validateJWT,revalidateToken);

module.exports = router;