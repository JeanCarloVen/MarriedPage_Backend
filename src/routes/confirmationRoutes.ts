import { Router } from 'express'
import { body } from 'express-validator'
import { ConfirmationControllers } from '../controllers/ConfirmationControllers'
import { handleInputErrors } from '../middlewares/validations'

const router = Router() 

router.post('/',
  body('email').notEmpty().withMessage('El email es obligatorio').isEmail(),
  body('firstName').notEmpty().withMessage('El nombre es obligatorio'),
  body('lastName').notEmpty().withMessage('El apellido es obligatorio'),
  body('phone').notEmpty().withMessage('El teléfono es obligatorio'),
  body('confirmation').notEmpty().withMessage('La confirmación es obligatoria').isBoolean(),
  body('plusOne').notEmpty().withMessage('irá tu invitado?').isBoolean(),
  body('lastName').notEmpty().withMessage('El apellido es obligatorio'),
  handleInputErrors,
  ConfirmationControllers.createConfirmation
)
router.get('/', ConfirmationControllers.getAllconfirmations)


export default router