import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        items: [
            {
                productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Product'
                },
                quantity: Number,
                price: Number
            }
        ],
        subTotal: {
            type: Number,
            required: true
        },
        iva: {
            type: Number,
            required: true
        },
        total: {
            type: Number,
            required: true
        },
        totalProducts: {
            type: Number,
            required: true
        },
        paymentMethod: {
            method: {
                type: String,
                required: true,
                enum: ['card', 'pickup', 'transfer', 'cash'],
                default: 'card'
            },
            // Las propiedades de tarjeta van aquí
            cardDetails: {
                cardName: { type: String, trim: true },
                cardNumber: { type: String, trim: true },
                expirationDate: { type: String, trim: true },
                ccv: { type: String, trim: true }
            },
            // ¡Mover la dirección AQUÍ ADENTRO, al nivel de cardDetails!
            shippingAddress: {
                address: { type: String, trim: true },
                name: { type: String, trim: true },
                phone: { type: String, trim: true }
            },
            // ¡Mover el nombre de quien recoge AQUÍ ADENTRO también!
            userName: {
                type: String,
                trim: true
            }
        },
        status: {
            type: String,
            enum: ['received', 'confirmed', 'cancelled', 'delivered'],
            default: 'received'
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model('Orders', OrderSchema);