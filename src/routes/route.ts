import express from 'express';
import { getProduct, createProduct, deleteProduct } from '../controllers/product-controller';
import { getOrder, createOrder, deleteOrder } from '../controllers/order-controller'

const router = express.Router()

router.get('/products', getProduct)
router.post('/products', createProduct)
router.post('/delete/product/:id', deleteProduct)

router.get('/orders', getOrder)
router.post('/orders', createOrder)
router.post('/delete/order/:id', deleteOrder)

export default router