export interface ICreateProduct{
    name:string;
    description:string;
    slug:string;
    stock:number;
    price:number;
    imgUrl:File;
}

export interface ICategory {
    _id: string;
    name: string;
  }
  
  export interface ISubCategory {
    _id: string;
    name: string;
  }
  
  export interface IProduct {
    id?: string | undefined;
    _id?: string;
    name: string;
    price: number;
    description: string;
    slug: string;
    stock: number;
    imgUrl: string;
    category?: ICategory;        // object بعد populate
    subCategory?: ISubCategory;  // object بعد populate
  }