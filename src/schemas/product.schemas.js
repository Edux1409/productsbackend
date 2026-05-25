import { z } from 'zod';

export const productSchemas = z.object({
        name: z.string('Nombre del producto requerido'),
        price: z.string()
        .transform( (val)=> parseFloat(val))
        .pipe(
        z.number('Precio del producto requerido')
                .positive('El numero debe ser mayor a 0')
                .refine((val)=>!isNaN(val),{error: 'El precio debe ser un numero valido'})
        ),
        quantity: z.string()
        .transform((val)=> parseInt(val))
        .pipe(z.number()
                .int({error: 'Cantidad de productos requerido'})
                .min(0, {error: 'La cantidad debe ser mayor a 0'})
                .refine((val)=>!isNaN(val),{error: 'El precio debe ser un numero valido'})
        )
});//fin de productSchema

//Esquema para actualizar un producto sin camiar imagen
export const productUpdateSchemas = z.object({
    name: z.string('Nombre del producto requerido'),
    price: z.string()
        .transform((val) => parseFloat(val))
        .pipe(
            z.number().positive('El numero debe ser mayor a 0')
        ),
    quantity: z.string()
        .transform((val) => parseInt(val))
        .pipe(
            z.number().int().min(0)
        ),
    image: z.string().optional() // Opcional si el middleware la pone después
});