import { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest, IPayload } from "../interfaces/interfaces";

export const validarJWT = (req: AuthRequest, res: Response, next: NextFunction) => {
    
    // x-token headers
    const token = req.header("x-token");

    if(!token){
        return res.status(401).json({
            ok: false,
            msg: "No hay token en la petición"
        });
    }

    try{
        const { uid, name } = jwt.verify(token, process.env.JWT_SECRET!) as IPayload;
        
        req.uid = uid;
        req.name = name;    
        
        next();

    } catch(error) {
        console.log(error);
        res.status(401).json({
            ok: false,
            msg: "Token no válido"
        });
    }
}