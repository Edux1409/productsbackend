import { TOKEN_SECRET } from "../config.js";
import jwt from "jsonwebtoken";

export const authRequired = (req,res,next) => {
    const  {token} = req.cookies;
    if(!token) //Si no hay token en las cookies
        return res.status(401)
            .json({message: ["No token, autorizacion denegada"]});
    //Verificamos  que el token sea valido
    jwt.verify(token,TOKEN_SECRET,(err,user) => {
        if (err)//Si hay error al validar el token
        return res.status(403)
            .json({message: ["Token invalido"]})
            //Si no hay error en el token , imprimos el usuario que inicio sesion
    req.user = user;

    next();
})
}
//console.log("Validando token...");
    //Imprimimos a consola los headers de la aplicacion
   // console.log(req.headers);
//req = recibir datos del cliente
//res = responder con datos al navegador
//next = indica que existe otra funcion siguiente por ejecutar
/* Si el middle se ejcuta correctamente, al final
se manda llamar a la funcion enxt
Si hay algun error en el middleware ahi se detiene la ejecucion*/