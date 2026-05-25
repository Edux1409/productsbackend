import { z } from "zod";

export const registerSchema = z.object({
    username: z.string('Nombre de usuario').min(5, {
        error: 'El nombre de usuario debe tener al menos 5 caracteres',
    }),
    email: z.email({
        error: (email) => email.input === undefined
                ? 'El email es requerido' 
                : 'El email no es valido',
    }),
    password: z.string('Contraseña requerida')
    .min(6, {
        error: 'La contraseña debe tener al menos 6 caracteres'
    })
});//Fin de registerSchema



export const loginSchema = z.object({
    email: z.email({
        error: (email) => email.input === undefined
                ? 'El email es requerido' 
                : 'El email no es valido',
    }),
    password: z.string('Contraseña requerida')
    .min(6, {
        error: 'La contraseña debe tener al menos 6 caracteres'
    })
});//Fin de loginSchema