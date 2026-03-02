
import { Request, Response } from "express"; 
import Usuario from "../models/Usuario";
import bcrypt from "bcryptjs";
import { generarJWT } from "../helpers/jwt";
import { AuthRequest } from "../interfaces/interfaces";


export const crearUsuario = async (req: Request, res: Response) => {

    try{
        const { email, password,name } = req.body;
        let usuario = await Usuario.findOne({ email });
         if(usuario){
            return res.status(400).json({
                ok: false,
                msg: "El usuario ya existe"
            });
        }
        usuario = new Usuario(req.body);
        const salt = bcrypt.genSaltSync();
        usuario.password = bcrypt.hashSync(password, salt);
        await usuario.save();

        const token = await generarJWT(usuario.id, usuario.name);
        res.status(201).json(
            { 
                ok: true,
                msg: "Usuario creado correctamente",
                usuario:usuario.name,
                token
            });
    }catch(error){
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: "Error al crear el usuario"
        });
    }
   

}


export const autenticarUsuario = async (req: Request, res: Response) => {
    const { email, password,name } = req.body;

    try{
        const usuario = await Usuario.findOne({ email });
        if(!usuario){
            return res.status(400).json({
                ok: false,
                msg: "No pudimos encontrar tu usuario"
            });
        }
        const validPassword = bcrypt.compareSync(password, usuario.password);
        if(!validPassword){
            return res.status(400).json({
                ok: false,
                msg: "Usuario o contraseña no validos"
            });
        }
        const token = await generarJWT(usuario.id, usuario.name);
        res.json(
           { 
               ok: true,
               uid: usuario.id,
               name: usuario.name,
               token
               
           });
    }catch(error){
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: "Error al autenticar el usuario"
        });
    }
}

export const revalidarToken = async (req: AuthRequest, res: Response) => {
    const uid = req.uid!;
    const name = req.name!;
    const token = await generarJWT(uid, name);
    res.json({ 
        ok: true,
        token
     });
}
