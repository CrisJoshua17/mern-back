
import jwt from "jsonwebtoken";


export const generarJWT = (uid: string, name: string) => {
    return new Promise((resolve, reject) => {
        const payload = { uid, name };
        jwt.sign(
            payload,
            process.env.JWT_SECRET!,
            { expiresIn: "2h" },
            (err, token) => {
                if (err) {
                    console.log(err);
                    reject("Error al generar el token");
                } 
                resolve(token);
            }
        );
    });
} 


