const mongoose = require('mongoose');
const { connections } = require('../config/DbConnect');

const OrderSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            ref: 'User',
        },
        productId: {
            type: String,
            ref: 'Product',
        },
        name: {
            type: String,
        },
        category: {
            type: String,
        },
        image: {
            type: String,
        },
        price: {
            type: Number,
        },
        oldPrice: {
            type: Number,
        },
        description: {
            type: String,
        },
        sale: {
            type: Boolean,
            default: false,
        },
        stock: {
            type: Number,
            default: 0,
        },
        rating: {
            type: Number,
            default: 0,
        },
        reviewsCount: {
            type: Number,
            default: 0,
        },
        gallery: {
            type: [String],
            default: [],
        },
        quantity: {
            type: Number
        },
        billingDetails: {
            firstName: { type: String },
            lastName: { type: String },
            companyName: { type: String },
            country: { type: String },
            streetAddress: { type: String, },
            apartment: { type: String },
            city: { type: String },
            state: { type: String },
            postalCode: { type: String },
            phone: { type: String },
            email: { type: String },
            orderNotes: { type: String },
        },
        discount: {
            type: Number
        },
        shippingType: {
            type: String
        },
        paymentmethod: {
            type: String
        },
        paymentTrasactionID: {
            type: String
        }
    },
    {
        timestamps: true,
    }
);

const Ordermodel = () => {
    if (!connections.products) {
        throw new Error("Product DB connection not initialized yet.");
    }
    return connections.products.model("Order", OrderSchema);
};

module.exports = Ordermodel
