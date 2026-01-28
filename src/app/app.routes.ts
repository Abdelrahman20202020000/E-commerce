import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { ProductDetails } from './layout/product-details/product-details';
import { AddProduct } from './dashboard/add-product/add-product';
import { UserList } from './dashboard/user-list/user-list';
import { AddCategory } from './dashboard/add-category/add-category';
import { ReviewList } from './dashboard/review-list/review-list';
import { AddReview } from './layout/add-review/add-review';
import { DashboardApprovedReviewList } from './dashboard/approved-review-list/approved-review-list';
import { AddUser } from './layout/add-user/add-user';
import { AddAddress } from './layout/add-address/add-address';
import { PurchaseList } from './dashboard/purchase-list/purchase-list';
import { CartList } from './dashboard/cart-list/cart-list';
import { RefundList } from './dashboard/refund-list/refund-list';
import { ApprovedRefund } from './dashboard/approved-refund/approved-refund';
import { RejectedRefund } from './dashboard/rejected-refund/rejected-refund';
import { Login } from './layout/login/login';
import { Dashboard } from './dashboard/dashboard';
import { AddSubCategory } from './dashboard/add-sub-category/add-sub-category';
import { DashboardCategoryList } from './dashboard/category-list/category-list';
import { DashboardSubCategoryList } from './dashboard/sub-category-list/sub-category-list';
import { DashboardProductList } from './dashboard/product-list/product-list';
import { LayoutProductList } from './layout/product-list/product-list';
import { MyCart } from './layout/my-cart/my-cart';
import { Account } from './layout/account/account';
import { LayoutCategoryList } from './layout/category-list/category-list';
import { ProductsBycategory } from './layout/category-list/products-bycategory/products-bycategory';
import { LayoutSubCategoryList } from './layout/sub-category-list/sub-category-list';
import { ProductsBySubcategory } from './layout/sub-category-list/products-by-subcategory/products-by-subcategory';
import { MyPurchaseList } from './layout/my-purchase-list/my-purchase-list';
import { PurchaseHistory } from './layout/purchase-history/purchase-history';
import { LayoutApprovedReviewList } from './layout/approved-review-list/approved-review-list';
import { MyRefunds } from './layout/my-refunds/my-refunds';

export const routes: Routes = [
    {path:'login',component:Login},{path:'dashboard',component:Dashboard,children:[
        // {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'users',component:UserList},
        {path:'products',component:DashboardProductList},
        {path:'refunds',component:RefundList},
        {path:'approvedreviews',component:DashboardApprovedReviewList},
        {path:'approvedrefunds',component:ApprovedRefund},
        {path:'purchases',component:PurchaseList},
        {path:'carts',component:CartList},
        {path:'addproduct',component:AddProduct},
        {path:'rejectedrefunds',component:RejectedRefund},
        {path:'addcategory',component:AddCategory},
        {path:'addsubcategory',component:AddSubCategory},
        {path:'categories',component:DashboardCategoryList},
        {path:'subcategories',component:DashboardSubCategoryList},
        {path:'reviews',component:ReviewList},
    ]}
    ,{
        path:'',
        component:Layout,
        children:[
            {path:'',component:LayoutProductList},
            {path:'account',component:Account},
            {path:'products',component:LayoutProductList},
            {path:'mypurchase',component:MyPurchaseList},
            {path:'purchasehistory',component:PurchaseHistory},
            {path:'myrefunds',component:MyRefunds},
            {path:'reviews',component:LayoutApprovedReviewList},
            {path:'categories',component:LayoutCategoryList},
            {path:'subcategories',component:LayoutSubCategoryList},
            {path:'productsbycategory/:id',component:ProductsBycategory},
            {path:'productsbysubcategory/:id',component:ProductsBySubcategory},
            {path:'mycart',component:MyCart},
            {path:'register',component:AddUser},
            {path:'addreview',component:AddReview},
            {path:'addaddress',component:AddAddress},
            {path:'product/:id',component:ProductDetails}
        ]
    }
];
