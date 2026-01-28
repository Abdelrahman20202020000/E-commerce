import { IAddress } from "./address.model";

export interface IUser{
    firstName:string,
    lastName:string,
    age:number,
    email:string,
    phone:string,
    buldingNumber:Number,
    floor:Number,
    apartment:String,
    streatName:String,
    specialMark:String,
    addresses?:IAddress[]
}

export interface IUsersRes{
    data:IUser[];
}