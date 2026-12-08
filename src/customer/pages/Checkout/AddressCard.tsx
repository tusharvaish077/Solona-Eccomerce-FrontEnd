import React from 'react';
import { IconButton, Radio, Tooltip } from '@mui/material';
import { EditOutlined, PhoneOutlined } from '@mui/icons-material';
import { teal } from '@mui/material/colors';
import { AddressItem } from '../../../State/customer/customers/userAddressSlice';

interface AddressCardProps {
  address: AddressItem;
  selected: boolean;
  onSelect: () => void;
  onEdit?: (address: AddressItem) => void;
}

const AddressCard: React.FC<AddressCardProps> = ({
  address,
  selected,
  onSelect,
  onEdit,
}) => {
  return (
    <div
      onClick={onSelect}
      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-150 ${
        selected
          ? 'border-teal-600 bg-teal-50/40 ring-1 ring-teal-600'
          : 'border-gray-200 bg-white hover:border-teal-300'
      }`}
    >
      <Radio
        checked={selected}
        onChange={onSelect}
        size="small"
        sx={{
          mt: '-2px',
          color: '#9ca3af',
          '&.Mui-checked': { color: teal[600] },
        }}
      />

      <div className="flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
              {address.name}
            </h3>
            {selected && (
              <span className="text-[11px] font-semibold text-teal-700 bg-teal-100 px-2.5 py-0.5 rounded-full">
                Delivering here
              </span>
            )}
          </div>

          {onEdit && (
            <Tooltip title="Edit address">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(address);
                }}
                sx={{
                  color: '#4b5563',
                  '&:hover': { color: '#0d9488', bgcolor: '#f0fdfa' },
                }}
              >
                <EditOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </div>

        <p className="text-sm text-gray-600 leading-relaxed">
          {address.address}, {address.locality}
          <br />
          {address.city}, {address.state} –{' '}
          <span className="font-medium text-gray-800">{address.pincode}</span>
        </p>

        <div className="flex items-center gap-1.5 pt-1 text-xs sm:text-sm text-gray-700">
          <PhoneOutlined sx={{ fontSize: 15, color: '#6b7280' }} />
          <span className="font-medium">{address.mobile}</span>
        </div>
      </div>
    </div>
  );
};

export default AddressCard;