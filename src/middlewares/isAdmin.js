import User from "../models/user.models.js";
import Role from "../models/roles.models.js";
import dotenv from "dotenv";

//configuramos las variables de entorno
dotenv.config();

//obtenemos el rol del usuario para la validacion de administrador
const roleAdmin = process.env.SETUP_ROLE_ADMIN;

export const isAdmin = async (req, res, next) => {
    try {
        const userFound = await User.findById(req.user.id); //Buscamos el usuario en la base de datos
        if(!userFound) //No se encontro el id en la base de datos
            return res.status(400)
                .json({message: ["No autorizado, usuario no encontrado"]});
        //Obtenemos el rol para eo usuario que incio sesion
        //comprobamos que sea administrador
        const role = await Role.findOne({role: roleAdmin});
        if(!role) //No se encontro el rol en la base de datos
            return res.status(400)
                .json({message: ["No autorizado, el rol para usuario no esta definido"]});

        //Si el rol del usuario pertenece a administrador
        if(role.role != roleAdmin)
            return res.status(400)//retornamos error en el rol
                .json({message: ["El usuario no esta autorizado para realizar esta operacion"]});
        //el usuario tiene un rol administrador
        next();

    } catch (error) {
        return res.status(401).json({message: ["No autorizado para esta operacion"]});
    }
};//Fin de isAdmin