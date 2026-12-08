import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CancelOutlined,
  CheckCircleOutline,
  ChevronRight,
  Inventory2Outlined,
  LocalShippingOutlined,
  ScheduleOutlined,
} from '@mui/icons-material';
import { Order, OrderItem } from '../../../types/orderTypes';

interface StatusConfig {
  label: string;
  badgeClass: string;
  icon: React.ReactNode;
}

const getStatusConfig = (status?: string): StatusConfig => {
  switch (status?.toUpperCase()) {
    case 'DELIVERED':
      return {
        label: 'Delivered',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        icon: <CheckCircleOutline sx={{ fontSize: 16 }} />,
      };
    case 'SHIPPED':
      return {
        label: 'Shipped',
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
        icon: <LocalShippingOutlined sx={{ fontSize: 16 }} />,
      };
    case 'CONFIRMED':
    case 'PLACED':
      return {
        label: status.charAt(0) + status.slice(1).toLowerCase(),
        badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
        icon: <CheckCircleOutline sx={{ fontSize: 16 }} />,
      };
    case 'CANCELLED':
      return {
        label: 'Cancelled',
        badgeClass: 'bg-red-50 text-red-700 border-red-200',
        icon: <CancelOutlined sx={{ fontSize: 16 }} />,
      };
    default:
      return {
        label: 'Pending',
        badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
        icon: <ScheduleOutlined sx={{ fontSize: 16 }} />,
      };
  }
};

const formatDate = (dateValue?: string): string => {
  if (!dateValue) return 'To be updated';
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return dateValue;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const OrderItemCard = ({ item, order }: { item: OrderItem; order: Order }) => {
  const navigate = useNavigate();

  // Support both order-service snapshot fields and legacy nested product fields
  const snapshotItem = item as OrderItem & {
    image?: string;
    title?: string;
    color?: string;
    productId?: number;
  };

  const productImage = snapshotItem.image || item.product?.images?.[0];
  const productTitle =
    snapshotItem.title ||
    item.product?.title ||
    `Product #${snapshotItem.productId ?? item.id}`;
  const productColor = snapshotItem.color || item.product?.color;
  const sellerName = item.product?.seller?.businessDetails?.businessName;

  const statusConfig = getStatusConfig(order.orderStatus);
  const isCancelled = order.orderStatus?.toUpperCase() === 'CANCELLED';
  const isDelivered = order.orderStatus?.toUpperCase() === 'DELIVERED';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/account/order/${order.id}/${item.id}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/account/order/${order.id}/${item.id}`);
        }
      }}
      className="group bg-white rounded-2xl border border-gray-200 hover:border-teal-500/60 hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden"
    >
      {/* Card Header: Status & Delivery Info */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-gray-50/80 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusConfig.badgeClass}`}
          >
            {statusConfig.icon}
            {statusConfig.label}
          </span>
          <span className="text-xs text-gray-500 font-medium">
            {isCancelled
              ? 'Order was cancelled'
              : isDelivered
                ? `Delivered on ${formatDate(order.deliverDate)}`
                : `Expected by ${formatDate(order.deliverDate)}`}
          </span>
        </div>

        <span className="text-xs font-medium text-gray-400">
          Order #{order.id}
        </span>
      </div>

      {/* Card Body: Product Snapshot & Price */}
      <div className="p-5 flex items-center gap-4 sm:gap-5">
        {/* Thumbnail */}
        <div className="w-20 h-24 sm:w-24 sm:h-28 shrink-0 rounded-xl overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center">
          {productImage ? (
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              src={productImage}
              alt={productTitle}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-gray-400 gap-1">
              <Inventory2Outlined sx={{ fontSize: 24 }} />
              <span className="text-[10px] font-medium">No Image</span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0 space-y-2">
          {sellerName && (
            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 truncate">
              {sellerName}
            </p>
          )}

          <h3 className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2 group-hover:text-teal-700 transition-colors">
            {productTitle}
          </h3>

          {/* Attribute Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {item.size && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                Size: {item.size}
              </span>
            )}
            {productColor && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                {productColor}
              </span>
            )}
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
              Qty: {item.quantity}
            </span>
          </div>

          {/* Price */}
          {item.sellingPrice != null && (
            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-sm sm:text-base font-bold text-gray-900">
                ₹{item.sellingPrice.toLocaleString('en-IN')}
              </span>
              {item.mrpPrice != null && item.mrpPrice > item.sellingPrice && (
                <span className="text-xs text-gray-400 line-through">
                  ₹{item.mrpPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right Chevron Indicator */}
        <div className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-gray-50 text-gray-400 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors shrink-0">
          <ChevronRight />
        </div>
      </div>
    </div>
  );
};

export default OrderItemCard;