import axios from "axios"
import { ApiUrl } from "./BaseUrl"

const BaseUrl = ApiUrl.order
const OrderMethods = {
    GetAllOrder: async () => {
        let res = await axios.get()
        return res.data
    },
    CreateOrder: async (data) => {
        let res = await axios.post(BaseUrl, data)
        return res.data
    },
    UpdateOrder: async (id, data) => {
        let res = await axios.patch(`${BaseUrl}/${id}`, data)
        return res.data
    },
    DeleteOrder: async (id) => {
        let res = await axios.delete(`${BaseUrl}/${id}`)
        return res.data
    }
}

export default OrderMethods