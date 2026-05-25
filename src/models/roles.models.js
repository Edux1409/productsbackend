import mongoose from 'mongoose';

const rolesSchema = new mongoose.Schema({
    role: {
        type: String,
        required: true,
        trim: true
    }
})//Fin de rolesSchema

export default mongoose.model('Role',rolesSchema);