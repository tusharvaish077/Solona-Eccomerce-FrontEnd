import { useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './Theme/theme';
// @ts-ignore: CSS module declarations are not available in this TS config
import './App.css';
// import Navbar from './customer/components/Navbar/Navbar';
import Navbar from './customer/components/NavbarNew/Navbar';
import BrandManagement from "./Brand/BrandManagement";
import Product from './customer/pages/Product/Product';
import ProductDetails from './customer/pages/ProductDetails/ProductDetails';
import Review from './customer/pages/Review/Review';
import Cart from './customer/pages/Cart/Cart';
import Checkout from './customer/pages/Checkout/Checkout';
import Account from './customer/pages/Account/Account';
import { Route, Routes } from 'react-router-dom';
import BecomeSeller from './customer/pages/Become Seller/BecomeSeller';
import SellerDashboard from './seller/Pages/SellerDashboard/SellerDashboard';
import AdminDashboard from './admin/Pages/Dashboard/AdminDashboard';
import { useAppDispatch, useAppSelector } from './State/Store';
import { fetchSellerProfile } from './State/seller/sellerSlice';
import Auth from './customer/pages/Auth/Auth';
import { fetchUserProfile } from './State/AuthSlice';
import PaymentSuccess from './customer/pages/Checkout/PaymentSuccess';
import Wishlist from './customer/pages/Wishlist/Wishlist';
import { fetchHomePageData } from './State/customer/customers/asyncThunks';
import HomeScreen from './Home/components/HomeScreen';
import CategoryManagement from './Admins/Catalog/Categories/CategoryManagement';
import VerifySeller from './customer/pages/Become Seller/VerifySeller';



function App() {
  const dispatch = useAppDispatch();
  const {auth} = useAppSelector(store =>store)
  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(fetchSellerProfile(jwt));
    }
    dispatch(fetchHomePageData());
  }, [dispatch]);

useEffect(() => {
  const jwt = auth.jwt || localStorage.getItem("jwt");
    if (jwt) {
      dispatch(fetchUserProfile({ jwt }));
    }
  }, [auth.jwt, dispatch]);



  return (
    
<ThemeProvider theme={theme}>
  <CssBaseline />
  {/* start */}
  <div className="">
     <Navbar/>

     {/* <Home/> */}
     {/* <Product/> */}
     {/* <ProductDetails/> */}
     {/* <Review/> */}
     {/* <Cart/> */}
     {/* <Checkout/> */}
     {/* <Account/> */}

      <Routes>
        {/* <Route path ="/" element={<Home/>}/> */}
        <Route path ="/" element={<HomeScreen/>} />
        <Route path ="/login" element={<Auth/>}/>
        <Route path="/products" element={<Product/>} /> 
        <Route path ="/products/:category" element={<Product/>}/>
        <Route path ="/reviews/:productId" element={<Review/>}/>
        <Route path ="/product-details/:category/:name/:productId" element={<ProductDetails/>}/>
        <Route path ="/cart" element={<Cart/>}/>
        <Route path ="/wishlist" element={<Wishlist/>}/>
        <Route path ="/checkout" element={<Checkout/>}/>
        <Route path ="/payment-success/:orderId" element={<PaymentSuccess/>}/>
        <Route path ="/account/*" element={<Account/>}/>
        <Route path ="/become-seller/*" element={<BecomeSeller/>}/>
        <Route path ="/seller/*" element={<SellerDashboard/>}/>
        <Route path="/verify-seller" element={<VerifySeller />} />
        <Route path="/verify-seller/:otp" element={<VerifySeller />} />
        <Route path ="/admin/*" element={<AdminDashboard/>}/>
        {/* <Route path="/admin/homepage" element={<HomepageManagement />} /> */}
        <Route path="/admin/categories" element={<CategoryManagement />}/>
        <Route path="/admin/brands" element={<BrandManagement />} />
      </Routes>


   </div>
   
</ThemeProvider>
   
  );
}

export default App;
