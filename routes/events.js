const {Router} = require('express');
const {check} = require('express-validator');
const router = Router();

const { validateJWT } = require('../middlewares/jwt-validate');
const { validateField } = require('../middlewares/field-validator');

const { getEvent, createEvent, updateEvent, deleteEvent } = require('../controllers/events');
const isDate = require('../helpers/isDate');

router.use(validateJWT);

router.get('/', getEvent);

router.post('/',
    [
        check('title','El titulo es obligatorio').not().isEmpty(),
        check('start','Fecha de inicio es obligatorio').custom(isDate),
        check('end','Fecha de finalizacion es obligatorio').custom(isDate),
    ],
    validateField
    , createEvent);

router.put('/:id', updateEvent);

router.delete('/:id', deleteEvent);

module.exports = router;