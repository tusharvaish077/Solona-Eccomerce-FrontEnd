import React from 'react';
import { IconButton, Tooltip } from '@mui/material';
import {
  DeleteOutline,
  EditOutlined,
  LocationOnOutlined,
  PhoneOutlined,
} from '@mui/icons-material';

export interface AddressItem {
  id: number;
  name: string;
  locality: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  mobile: string;
}

interface UserAddressCardProps {
  address: AddressItem;
  onEdit?: (address: AddressItem) => void;
  onDelete?: (id: number) => void;
}

const UserAddressCard: React.FC<UserAddressCardProps> = ({
  address,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="group relative flex flex-col justify-between p-5 bg-white border border-gray-200 rounded-xl hover:border-teal-400 hover:shadow-md transition-all duration-200">
      <div>
        {/* Top Row: Name + Actions */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <LocationOnOutlined className="text-teal-600" fontSize="small" />
            <h3 className="font-semibold text-gray-900 text-base">
              {address.name}
            </h3>
          </div>

          <div className="flex items-center gap-0.5 -mt-1 -mr-1">
            {onEdit && (
              <Tooltip title="Edit address">
                <IconButton
                  size="small"
                  onClick={() => onEdit(address)}
                  sx={{ color: '#4b5563', '&:hover': { color: '#0d9488', bgcolor: '#f0fdfa' } }}
                >
                  <EditOutlined fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {onDelete && (
              <Tooltip title="Delete address">
                <IconButton
                  size="small"
                  onClick={() => onDelete(address.id)}
                  sx={{ color: '#4b5563', '&:hover': { color: '#dc2626', bgcolor: '#fef2f2' } }}
                >
                  <DeleteOutline fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </div>
        </div>

        {/* Address Lines */}
        <p className="text-sm text-gray-600 leading-relaxed pl-7">
          {address.address}, {address.locality}
          <br />
          {address.city}, {address.state} – <span className="font-medium text-gray-800">{address.pincode}</span>
        </p>
      </div>

      {/* Mobile Footer */}
      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100 pl-7 text-sm text-gray-700">
        <PhoneOutlined sx={{ fontSize: 16, color: '#6b7280' }} />
        <span className="font-medium">{address.mobile}</span>
      </div>
    </div>
  );
};

export default UserAddressCard;