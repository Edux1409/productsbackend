import mongoose from 'mongoose';

function idMongoDbValidator(id) {
    //validacion basica que no este el id vacio
    //y su longitud sea de 24 caracteres hexadecimales
    if (!id || id.trim().length !== 24)
        return false;
    //validar en formato hexadecimal
    const isValidHex = /^[0-9a-fA-F]{24}$/.test(id.trim());
    if (!isValidHex)
        return false;

    return true;
}//Fin de idMongoDbValidator
export const validateId = (req,res,next)=>{
    try {
        const { id } = req.params

        //validaciones basicas de vacio,longityd y hexadecimal
        const isIdValid = idMongoDbValidator(id);

        if(!isIdValid)
            return res.status(400)
                .json({ message: ['Id no valido o  longitud invalida'] });

        //Limpiarlo de espacios en blanco
        const cleanId = id.trim();

        //validamos con mongoose
        if (!mongoose.isValidObjectId(cleanId))
            return res.status(400)
                .json({ message: ['Formato de Id no valido para MongoDB'] });
        //validar si es posible cerar un objectID con los datos del Id
        const objectId = mongoose.Types.ObjectId.createFromHexString(cleanId);

        //verifico si el objeto creado es valido
        if(objectId.toString() !== cleanId.toLowerCase())
            return res.status(400)
                .json({ message: ['Error al procesar el ID'] });

        //validar los IDs "especiales" reservados por MongoDB
        //o IDs sospechosos para testing de ataques
        //o se secuencias que nunca generará mongo un ID

        const reservedOrSuspiciousObjectIds = [
            '000000000000000000000000', //ID nulo
            'ffffffffffffffffffffffff', //ID máximo
            //patrones de testing comunes
            'aaaaaaaaaaaaaaaaaaaaaaaaaa', //ID repetitivo
            'bbbbbbbbbbbbbbbbbbbbbbbbbb', //ID repetitivo
            'cccccccccccccccccccccccccc', //ID repetitivo
            //Secuencias de datos obvias
            '0123456789abcdef01234567', //ID secuencial común
            //Palabras o conceptos en hexadecimal
            'deadbeefdeadbeefdeadbeef', //ID de broma común
            'cafebabecafebabecafebabe', //ID de broma común
            'badc0feebadc0feebadc0fee', //ID de broma común
            '1234567890abcdef12345678', //ID secuencial común
            'abcdefabcdefabcdefabcdef', //ID repetitivo
        ];
        if (reservedOrSuspiciousObjectIds.includes(cleanId.toLowerCase()))
            return res.status(400)
                .json({ message: [' Error ID reservado o sospechoso'] });

        next(); //Si pasa todas las validaciones se ejecuta next
    } catch (error) {
        return res.status(400)
                .json({ message: ['El Id no es un ObjectId válido'] });
    }
};//Fin de validateId