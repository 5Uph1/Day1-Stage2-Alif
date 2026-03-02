import { Request, Response } from "express";
import { orders, Order } from "../models/order-model";
import { products } from "../models/product-model";

export const getOrder = (req:Request, res:Response) => {
    res.json(orders);
}

export const createOrder = (req:Request, res:Response) => {
    const { items } = req.body

    let totalPrice = 0;

    for (const item of items) {
        const product = products.find(p => p.name === item.productName);

        if (!product) {
            return res.status(404).json({
                message: `Product ${item.productName} tidak ditemukan`
            });
        }

        if (product.stock < item.quantity) {
            return res.status(400).json({
                message: `Stock ${product.name} tidak cukup`
            });
        }

        totalPrice += product.price * item.quantity;

        // Kurangi stock
        product.stock -= item.quantity;
    }

    const newOrder = {
        id: orders.length + 1,
        items,
        totalPrice
    }

    orders.push(newOrder);
    res.status(201).json({
        message: "Order berhasil dibuat",
        data: newOrder
    });
}

export const deleteOrder = (req:Request, res:Response) => {
    const id = Number(req.params.id)

    const index = orders.findIndex(products => products.id === id)

    if(index === -1){
        res.status(404).json({
            message: "Order tidak ditemukan",
        })
    }

    orders.splice(index, 1)

    return res.status(201).json({
        message: "Delete berhasil"
    })
}