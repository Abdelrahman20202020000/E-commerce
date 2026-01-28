
export interface ICart{
    user?:string,
    products:ICartProduct[],
    totalQuantity:number,
    totalPrice:number,
    isCheckedOut:boolean
}

interface ICartProduct{
    product:IProduct,
    quantity:number,
    price:number,
    imgUrl:string
}

interface IProduct {
    _id: string;
    name: string;
    price: number;
    imgUrl:string

  }