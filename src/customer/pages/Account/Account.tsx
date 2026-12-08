import React, { useEffect } from 'react';
import { Avatar, Divider } from '@mui/material';
import {
  ShoppingBagOutlined,
  PersonOutline,
  CreditCardOutlined,
  LocationOnOutlined,
  LogoutOutlined,
} from '@mui/icons-material';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Orders from './Orders';
import OrderDetails from './OrderDetails';
import UserDetails from './UserDetails';
import Address from './Address';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { logout } from '../../../State/AuthSlice';
import { getWishlistByUserId } from '../../../State/customer/wishlistSlice';

const menu = [
  { name: 'Orders', path: '/account/orders', icon: <ShoppingBagOutlined fontSize="small" /> },
  { name: 'Profile', path: '/account', icon: <PersonOutline fontSize="small" /> },
  { name: 'Saved Cards', path: '/account/saved-cards', icon: <CreditCardOutlined fontSize="small" /> },
  { name: 'Addresses', path: '/account/addresses', icon: <LocationOnOutlined fontSize="small" /> },
  { name: 'Logout', path: '/', icon: <LogoutOutlined fontSize="small" />, isLogout: true },
];

const Account = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { auth } = useAppSelector((store) => store);

  const handleClick = (item: (typeof menu)[number]) => {
    if (item.isLogout) {
      dispatch(logout(navigate));
      return;
    }
    navigate(item.path);
  };

  useEffect(() => {
    dispatch(getWishlistByUserId());
  }, [dispatch]);

  const userName = auth.user?.fullName || 'Customer';
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 px-4 sm:px-8 lg:px-20 xl:px-40">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 pb-6">
          <Avatar
            sx={{
              width: 52,
              height: 52,
              bgcolor: '#0d9488',
              fontWeight: 700,
              fontSize: '1.25rem',
            }}
          >
            {userInitial}
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{userName}</h1>
            {auth.user?.email && (
              <p className="text-sm text-gray-500">{auth.user.email}</p>
            )}
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[70vh]">
            {/* Sidebar Navigation */}
            <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-gray-100 p-4 bg-gray-50/40">
              <nav className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible">
                {menu.map((item) => {
                  const isActive =
                    !item.isLogout && location.pathname === item.path;

                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => handleClick(item)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                        item.isLogout
                          ? 'text-red-600 hover:bg-red-50 lg:mt-4'
                          : isActive
                          ? 'bg-teal-600 text-white shadow-sm'
                          : 'text-gray-700 hover:bg-teal-50 hover:text-teal-700'
                      }`}
                    >
                      {item.icon}
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Right Content Area */}
            <section className="lg:col-span-9 p-6 lg:p-8">
              <Routes>
                <Route path="/" element={<UserDetails />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/order/:orderId/:orderItemId" element={<OrderDetails />} />
                <Route path="/addresses" element={<Address />} />
              </Routes>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;