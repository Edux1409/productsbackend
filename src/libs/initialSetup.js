import Role from '../models/roles.models.js';
import User from '../models/user.models.js';
import bcryptjs from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDB } from '../db.js';
export const initialSetup = async () => {
    try{
        //configuramos la lectura de varibales de entorno
        dotenv.config();

        //Nos conectamos a la db
        connectDB();

        //Importamos los roles
        const roleAdmin = process.env.SETUP_ROLE_ADMIN;
        const roleUser = process.env.SETUP_ROLE_USER;
        //busacmos si existen los roles en la base de datos
        const countRoles = await Role.estimatedDocumentCount();

        //Si countRoles es 0, significa que no hay roles creados
        if (countRoles == 0){
            //Creamos los roles
            console.log("Creando roles");
            await Promise.all([
                new Role ( { role: roleUser } ).save(),
                new Role ( { role: roleAdmin } ).save()
            ]);
        }//fin de if (countRoles)
        //Importamos los datos del usuario Admin
        const setupAdminName = process.env.SETUP_ADMIN_USERNAME;
        const setupPwd = process.env.SETUP_ADMIN_PWD;
        const setupEmail = process.env.SETUP_ADMIN_EMAIL;

        //Buscamos si ya existe el usuario admin
        const userAdmin = await User.findOne({username: setupAdminName});
        if (userAdmin == null){//No existe  un usuario administrador
            //Se crea el usuario admin tomando las varibales de ambiente
            console.log('Creando usuario admin');
            const roleAdminDB = await Role.findOne({role: roleAdmin});
            const passwordAdmin = await bcryptjs.hash(setupPwd,10);
            const newUserAdmin = new User({
                username: setupAdminName,
                email: setupEmail,
                password: passwordAdmin,
                role: roleAdminDB
            });
            await newUserAdmin.save();
            console.log("Roles y usuarios inicializados")
        }//Fin de if (userAdmin == null)

    }catch(error){
        console.log(error);
        console.log("Error al iniciar los roles de usuario")
    }
};//Fin de initialSetup

initialSetup();