const Router = require('express')
const OrderController = require('../controllers/Order.controller')

const OrderRouter = Router()

OrderRouter.get("/", OrderController.OrderGet)
OrderRouter.post("/", OrderController.OrderCreate)

OrderRouter.get("/:id", OrderController.OrderGetByID)
OrderRouter.patch("/:id", OrderController.OrderUpadate)
OrderRouter.delete("/:id", OrderController.OrderDelete)


module.exports = OrderRouter