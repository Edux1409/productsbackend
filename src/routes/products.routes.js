import { Router } from "express";
import { authRequired } from "../middlewares/validateToken.js";
import {
    getProducts,
    createProduct,
    getProduct,
    deleteProduct,
    updateProductWithImage,
    updateProductWithoutImage,
    getAllProducts
} from "../controllers/product.controller.js";

//Importamos el validatorSchema
import { validateSchema } from "../middlewares/validateSchema.js";

//Importamos el esquema de productos para validacion
import { productSchemas, productUpdateSchemas } from "../schemas/product.schemas.js";

//Importamos el middleware para subir la imagenes a cloudinary

import { uploadToCloudinary } from "../middlewares/uploadImage.js";

//Importamos el middleware para validar si el usuario es admin
import { isAdmin } from "../middlewares/isAdmin.js";


//Importamos el middleware para validar el ID de MongoDB
import { validateId } from "../middlewares/validateId.js";

const router = Router();
//Ruta para obtener todos los productos para la comparamos
router.get('/products/getallproducts', getAllProducts);
export default router;

//Ruta para obtener todos los productos
router.get('/products', authRequired,isAdmin, getProducts);

//Ruta para agregar productos
router.post('/products',authRequired, isAdmin,uploadToCloudinary,
            validateSchema(productSchemas), createProduct);




//Ruta para obtener *UN* producto por id
router.get('/products/:id', authRequired,isAdmin,validateId, getProduct);

//Ruta para eliminar un producto por id
router.delete('/products/:id', authRequired,isAdmin, validateId, deleteProduct);

//Ruta para actualizar un producto por id SIN CAMBIAR LA IMAGEN
router.put('/products/:id',validateId,authRequired,isAdmin,validateSchema(productSchemas), updateProductWithoutImage);
// En products.routes.js
// router.put('/products/:id', validateId, authRequired, isAdmin, uploadToCloudinary, validateSchema(productSchemas), updateProductWithoutImage);

//Ruta para actualizar un producto por id CON CAMBIAR LA IMAGEN
router.put('/products/updatewithimage/:id',validateId,authRequired,isAdmin,uploadToCloudinary,validateSchema(productUpdateSchemas), updateProductWithImage);

