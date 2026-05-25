import { Router } from "express";
import { login, register, logout, profile, verifyToken } from "../controllers/auth.controller.js";
import { authRequired } from "../middlewares/validateToken.js";


//Importamos el validatorSchema

import { validateSchema } from "../middlewares/validateSchema.js";

//Importamos los schemas de validacion
import { loginSchema, registerSchema } from "../schemas/auth.schemas.js";

//Router redirecciona a la funcion de la ruta solicitada
const router = Router();

//Ruta para validar el token
router.get('/verify', verifyToken);

//Registro de usuarios
router.post('/register',validateSchema(registerSchema), register);

//iniciar sesion
router.post('/login', validateSchema(loginSchema), login);

//cerrar sesion
router.post('/logout', logout);

//visualizar el perfil
router.get('/profile',authRequired, profile);


export default router;
