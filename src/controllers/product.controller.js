import Product from '../models/product.models.js';
import { v2 as cloudinary } from 'cloudinary';

//Funcion para obtener todos los productos
export const getProducts = async (req,res) => {
try{
    //            Select * from productos

    const products = await Product.find({ user: req.user.id })
                                    //.populate("user");
    res.json(products);
}catch(error){
    console.log(error);
    res.status(500)
        .json({message: ["Error al obtener los productos"]})
}
};//Fin de getProducts


//Funcion para obtener un producto por id
export const getProduct = async (req,res) => {
    try{
        //            Select * from productos where id = req.params.id
    const product = await Product.findById(req.params.id);
    if(!product) //No se encontro el producto
        return res.status(400)
            .json({message: ["Producto no encontrado"]});
    res.json(product);
}catch(error){
    console.log(error);
    res.status(500)
    .json({message: ["Error al obtener el producto"]})
}
};//Fin de getProduct


//Funcion para crear un nuevo producto
export const createProduct = async (req,res) => {
try{
    const {name,price,quantity } = req.body;
    const newProduct = new Product({
        name,
        price,
        quantity,
        image: req.urlImage,
        user:req.user.id
    }); //Insert into produtos values (name,price,quantity)
    const productSaved = await newProduct.save();
    res.json(productSaved);
}catch(error){
    console.log(error);
    res.status(500)
    .json({message: ["Error al crear los productos"]})
}
};//Fin de createProduct


//Funcion para eliminar un producto
export const deleteProduct = async (req,res) => {
    try{
        //Antes de eliminar el producto comnprobamos que exista el producto
        //En la base de datos para primeramente eliminar su imagen
        //Y posteriormente eliminar el producto de la bd

    const product = await Product.findById(req.params.id);
    if(!product) //No se encontro el producto
    return res.status(400)
            .json({message: ["Producto no encontrado"]});

    //Para eliminar la imagen de cloudinary, es necesario extraer
    //unicamente el nombre de la imagen, sin la url ni extension.

    //Obtenemos la url de la imagen de cloudinary
    const imageUrl = product.image

    //Dividimos la URl por / y nos quedamos con el ultimo elemento
    //que contiene el nombre de la imagen
    const urlArray = imageUrl.split('/');

    //imagen contener el id de la imagen de cloudinary

    const image = urlArray [ urlArray.length-1 ];

    //Dividimos el nombre de la imagen para quitar la extension

    const imageName = image.split('.')[0];


    //Eliminamos la imagen de cloudinary  enviando el nombre de la imageName
    const result = await cloudinary.uploader.destroy(imageName);

    if(result.result === 'ok'){
        //Si, se elimino la imagen de cloudinary, por lo tanto
        //eliminamos el producto

        //            Delete * from productos where id = req.params.id
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if(!deletedProduct)//No se encontro el producto a borrar o hubo error al borrar
        return res.status(404)
            .json({message: ['Error al eliminar el producto, producto no encontrado']});
    return res.json(deletedProduct)
    //fin de result==='ok'
    }else{
        //si hubo erro al eliminar la imagen por lo tanto, no eliminamos el producto
    return res.status(500)
            .json({message: ['Error al eliminar la imagen del producto']})
    }//Fin de else
}catch(error){
    console.log(error);
    res.status(500)
    .json({message: ["Error al eliminar los productos"]})
}
};//Fin de deleteProduct

//Funcion para actualizar un producto SIN ACTUALIZAR LA IMAGEN
export const updateProductWithoutImage = async (req,res) => {
    try{

        //comprobamos que exista el producto en la bd
    const product = await Product.findById(req.params.id);
    if(!product) //No se encontro el producto
        return res.status(400)
            .json({message: ["Producto no encontrado"]});

    const dataProduct=({
        name: req.body.name,
        price: req.body.price,
        quantity: req.body.quantity,
        image: req.body.image, //URL de la imagen ya en cloudinary
        user: req.user.id
    });
    //            Update * from productos set name = $name, price = $price, quantity = $quantity where id = $id

    const updateProduct = await Product.findByIdAndUpdate(req.params.id, dataProduct,
                                                                                                {new: true});//para que regrese la version actualizada
    res.json(updateProduct);
}catch(error){
    console.log(error);
    res.status(500)
    .json({message: ["Error al actualizar los productos"]})
}
};//Fin de updateProduct

//Función para actualizar un producto actualizando su imagen
export const updateProductWithImage = async (req, res) => {
    try {
        //Comprobamos que exista el producto a actualizar en la bd
        const product = await Product.findById(req.params.id);
        if(!product) //No se encontró el producto
            return res.status(404)
                        .json({message: ['Producto no encontrado']})

        //Comprobamos que venga el NUEVO archivo para actualizar
        if(!req.file){
            return res.status(500)
                        .json({message: ['Error al actualizar el producto, no se encontró la imagen']})
        }
        const imageUrl = product.image;
        const urlArray = imageUrl.split('/');
        const image = urlArray[ urlArray.length - 1];
        const imageName = image.split('.')[0];
        const result = await cloudinary.uploader.destroy(imageName);

        if(!result.result === 'ok'){ //Hubo error al eliminar la imagen
            return res.status(500)
                        .json({message: ['Error al eliminar la imagen del producto']})
        }//Fin de !result

        const dataProduct = ({
            name: req.body.name,
            price: req.body.price,
            quantity: req.body.quantity,
            image: req.body.image, //URL de la NUEVA imagen ya en cloudinary
            user: req.user.id
        });

        const updateProduct = await Product.findByIdAndUpdate(req.params.id, dataProduct,dataProduct,
                                                                                                {new: true});//para que regrese la version actualizada
        res.json(updateProduct);

    }catch(error){
        console.log(error);
        res.status(500)
            .json({message: ['Error al actualizar un producto y actualizar la imagen']})
    }
}//Fin de updateProductWithImage


//Funcion para obtener todos los porductos para el carrito de comparamos
//La parte publica de la tienda

export const getAllProducts = async (req, res) => {
    try{
        const products = await Product.find();
        res.json(products);

    }catch(error){
        console.log(error);
        return res.status(500)
            .json({message: ["Error al obtener todos los productos"]})
    }
};//Fin de getAllProducts