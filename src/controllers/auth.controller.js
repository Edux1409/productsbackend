import User from '../models/user.models.js';
import bcrypt from 'bcryptjs';
import { createAccessToken } from '../libs/jwt.js'; // Aquí sí es necesaria
//funcion para registrar usuarios
import Role from '../models/roles.models.js';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import { TOKEN_SECRET } from '../config.js';

//configuramos las variables de entorno

dotenv.config();

//Obtenemos el rol de usuario para el registrado
const roleUser = process.env.SETUP_ROLE_USER;

//Objeto request = req <-- Recibe las peticiones de los clientes
//Objeto response = res <-- Envia la respuesta del backend a los clientes

//funcion para valifar el token de inicio de sesion
export const verifyToken = async (req, res) => {
    const { token } = req.cookies;
    if (!token)
        return res.status(400).json({ message: ["No autorizado"] });

    jwt.verify(token, TOKEN_SECRET,async (err, user) => {
        if (err) // hay erorr al validar
            return res.status(401).json({ message: ["No autorizado "] });
        const userFound = await User.findById(user.id);
        if (!userFound)
            return res.status(401).json({ message: ["No autorizado"] });

    //valdiar el rol del Usuario
    const role = Role.findById(userFound.role);
    if(!role) // No se encuentra el rol del usuario en la BD
        return res.status(401).json({message: ["No autorizado, el rol no esta definido"]});1
    const userResponse = {
        id: userFound._id,
        username: userFound.username,
        email: userFound.email,
        role: role.role
    };
    return res.json(userResponse);
    });// fin de jwt.verify
};

//Funcion para registrar usuarios
export const register = async(req,res) => {


    try {
        const {username,email,password} = req.body;

        //validar que el email no este registrado en la base de datos

        const userFound = await User.findOne({email});
        if(userFound) //Ua se encutra este email en la base de datos
            return res.status(400) //Retornamos error en el registro
                .json({message: ["El email ya esta registrado"]});


        const passwordHash = await bcrypt.hash(password,10);

         //Obtenemos el rol para usuarios
         //Y lo agregamos para guardarlo en la db con ese rol
        const role = await Role.findOne({role: roleUser});
        if(!role){
            return res.status(400)
                .json({message: ["El rol para usuarios no esta definido"]});
        }


        const newUser = new User({
            username,
            email,
            password : passwordHash,
            role: role._id
        });
        //Insert into usuarios values (username,email,password)
        const userSaved = await newUser.save();
        //console.log(newUser);
        //GEneramos el token de inicio de sesion
        const token = await createAccessToken({id: userSaved._id});


        //Verificamos si el token de sesion lo generamos para el entorno local de desarrollo, o lo generamos para el servidor en la nube

        if(process.env.ENVIRONMENT == 'local'){
            res.cookie('token',token, {
                sameSite: 'lax', //Para  que el back y el front esten locales

            });
        }else{//El back y el front se encuentran en distintos servidores
            //Tienen que compartir la cookie entre ellos
            res.cookie('token',token, {
                sameSite: 'none', //Para peticiones remotas
                secure: true //para activar https en deployment
            });

        };//Fin del if(process.env)


        res.json({
            id: userSaved._id,
            username: userSaved.username,
            email: userSaved.email,
            role: userSaved.role
        });
    } catch (error) {
        console.log(error);
        res.status(400)
        .json({message:[ "Error al registrar el usuario"]});
    }
}

//Funcion para iniciar sesion
export const login = async (req,res) => {
    const {email,password} = req.body;
    try{
        const userFound = await User.findOne({email});
        if (!userFound)
            return res.status(400)
                .json({message: ["Usuario no encontrado"]});
            //comparamos el password que envio el usuario con el que la DB
            const isMatch = await bcrypt.compare(password,userFound.password);
            if(!isMatch)
                return res.status(400)
                    .json({message: ["Contraseña no coincide"]});
            const token = await createAccessToken({id: userFound._id});
                //res.cookie("token",token);

            if(process.env.ENVIRONMENT == 'local'){
            res.cookie('token',token, {
                sameSite: 'lax', //Para  que el back y el front esten locales

            });
            }else{//El back y el front se encuentran en distintos servidores
            //Tienen que compartir la cookie entre ellos
            res.cookie('token',token, {
                sameSite: 'none', //Para peticiones remotas
                secure: true //para activar https en deployment
            });

        };//Fin del if(process.env)

        //Obtenemos el rol para el usuario que inicio sesion y lo asiganos en el retunr del usuario
        const role = await Role.findById(userFound.role);
        if(!role)//No se encuentra el rol del usuario
            return res.status(400)
                .json({message: ['Rol en login no encontrado']});
                //Existe el usuario en la base de datos y el password es correcto
                //Generamos el token de inicio de sesion y retornamos los datos del usuario

                res.json({
                    id: userFound._id,
                    username: userFound.username,
                    email: userFound.email,
                    role: role.role
                });
    }   catch(error){
        console.log(error);
    }
}//Fin de login

//Funcion para cerrar sesion de un usuario
export const logout = (req,res) => {
    res.cookie("token","",{
        expires: new Date(0)
    });
    return res.status(200).json({message: ["Sesion cerrada"]});
}
//Funcion para visualizar el perfil del usuario
export const profile = async  (req,res) => {
    const userFound = await User.findById(req.user.id);
    if(!userFound) //No se encontro el id en la base de datos
        return res.status(400)
            .json({message: ["Usuario no encontrado"]});
    res.json({
        id: userFound._id,
        username: userFound.username,
        email: userFound.email
    });

};//Fin de profile