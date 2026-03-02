export interface Order{
    id: number,
    items: {
        productName:string, 
        quantity: number
    }[],
    totalPrice: number,
}

export const orders:Order[]=[
    {id:1, items:[{ productName:"Sikat Gigi", quantity:2}], totalPrice:40000},
    {id:2, items:[{productName:"Sabun Cuci",quantity:1}],totalPrice:30000}
]