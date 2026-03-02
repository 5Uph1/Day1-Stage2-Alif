export interface Product{
    id:number,
    name:string,
    type:string,
    stock:number,
    price:number
}

export const products:Product[]=[
    {id:1, name:"Sikat Gigi",type:"Sikat",stock:3,price:20000},
    {id:2, name:"Sabun Cuci",type:"Sabun",stock:2,price:30000}
]