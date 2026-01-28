export interface ILogin{
    email:string;
    password:string;
}

export interface ILoginRes{
    token:string;
}

export interface IUserData{
    id:string,
    name:string,
    role:string,
    iat:number,
    exp:number;
}