import { Request, Response } from "express";
import { products, Product } from "../models/product-model";

export const getProduct = (req:Request, res:Response) => {
    res.json(products);
}

export const createProduct = (req:Request, res:Response) => {
    const { name, type, stock, price } = req.body

    const newProduct = {
        id: products.length + 1,
        name: name,
        type: type,
        stock: stock,
        price: price
    }

    products.push(newProduct);
    res.status(201).json({
        message: "Product berhasil dibuat",
        data: products
    });
}

export const deleteProduct = (req:Request, res:Response) => {
    const id = Number(req.params.id)

    const index = products.findIndex(products => products.id === id)

    if(index === -1){
        res.status(404).json({
            message: "Produk tidak ditemukan",
        })
    }

    products.splice(index, 1)

    return res.status(201).json({
        message: "Delete berhasil"
    })
}