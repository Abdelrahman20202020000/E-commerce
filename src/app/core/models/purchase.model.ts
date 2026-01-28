import { IAddress } from "./address.model";
import { IUser } from "./user.mode";

export interface IPurchase{
    _id?:string,
    user:IUser,
    userName:string,
    userAddress:IAddress,
    userPhone:string,
    products:IPurchaseProduct[],
    price:number,
    quantity:number,
    isCancelledByAdmin:boolean,
    status:string
}

interface IPurchaseProduct{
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