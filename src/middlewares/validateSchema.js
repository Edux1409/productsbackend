export const validateSchema = (schema) => (req,res,next) => {
    try{
        //Parse, valida el req.body contra el esquema definido
        //Si NO hay error, se ehjecuta next
        //console.log(req.body);//que es lo que llega desde el cliente/frontend
        schema.parse(req.body);
        next();
    } catch (error) {
        //Visualizar los errroes de zod
       // console.log(error);
        res.status(400)
                .json({
                    message: error.issues.map((error) => error.message)
                })
    }//Fin de catch
}//Fin de validateSchema