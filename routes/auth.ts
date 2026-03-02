
import express, { Request, Response } from "express";
import { crearUsuario, autenticarUsuario, revalidarToken } from "../controllers/authController";
import { check } from "express-validator";
import validarCampos from "../middlewares/validar-campos";
import { validarJWT } from "../middlewares/validar-jwt";


//? Rutas de usuarios Auth /api/auth/

const router = express.Router();


router.post("/new",
    [   
        check("name", "El nombre es obligatorio").not().isEmpty(),
        check("email", "El email es obligatorio").not().isEmpty(),
        check("password", "El password es obligatorio").not().isEmpty(),
        check("email", "El email es obligatorio").isEmail(),
        check("password", "El password debe tener al menos 6 caracteres").isLength({ min: 6 }),
        check("name", "El nombre debe tener al menos 3 caracteres").isLength({ min: 3 }),
        validarCampos
    ] 
    ,crearUsuario);

router.post("/",
    [
        check("email", "El email es obligatorio").not().isEmpty(),
        check("password", "El password es obligatorio").not().isEmpty(),
        check("email", "El email es obligatorio").isEmail(),
        check("password", "El password debe tener al menos 6 caracteres").isLength({ min: 6 }),
        validarCampos
    ] 
    ,autenticarUsuario);


router.get("/renew",validarJWT ,revalidarToken);


export default router;