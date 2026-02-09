const Ordermodel = require("../models/Order.model")


const OrderController = {
    OrderCreate: async (req, res) => {
        const Order = Ordermodel()
        let response = await Order.create(req.body)
        return res.status(201).json(response)
    },
    OrderGet: async (req, res) => {
        const Order = Ordermodel()
        let response = await Order.find()
        return res.status(200).json(response)
    },
    OrderGetByID: async (req, res) => {
        const { id } = req.params
        const Order = Ordermodel()
        let response = await Order.findById(id)
        return res.status(200).json(response)
    },
    OrderUpadate: async (req, res) => {
        const { id } = req.params
        const Order = Ordermodel()
        let response = await Order.findByIdAndUpdate(id, { $set: req.body }, {
            new: true,
        })
        return res.status(200).json(response)
    },
    OrderDelete: async (req, res) => {
        const { id } = req.params
        const Order = Ordermodel()
        let response = await Order.findByIdAndDelete(id)
        return res.status(200).json(response)
    }
}

module.exports = OrderController