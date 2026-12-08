import React from 'react';
import { Chip } from '@mui/material';
import {
  EmailOutlined,
  PersonOutline,
  PhoneOutlined,
  VerifiedOutlined,
} from '@mui/icons-material';
import { useAppSelector } from '../../../State/Store';

const UserDetails = () => {
  const { auth } = useAppSelector((store) => store);
  const user = auth.user;

  const profileFields = [
    {
      label: 'Full Name',
      value: user?.fullName,
      icon: <PersonOutline fontSize="small" className="text-teal-600" />,
    },
    {
      label: 'Email Address',
      value: user?.email,
      icon: <EmailOutlined fontSize="small" className="text-teal-600" />,
      badge: user?.email ? 'Verified' : undefined,
    },
    {
      label: 'Mobile Number',
      value: user?.mobile,
      icon: <PhoneOutlined fontSize="small" className="text-teal-600" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="pb-4 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-900">Personal Details</h2>
        <p className="text-sm text-gray-500">
          Your account information used for orders and notifications
        </p>
      </div>

      {/* Details Card */}
      <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-100 overflow-hidden">
        {profileFields.map((field) => (
          <div
            key={field.label}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-4 hover:bg-gray-50/60 transition-colors"
          >
            <div className="flex items-center gap-3 sm:w-56 shrink-0">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-teal-50">
                {field.icon}
              </div>
              <span className="text-sm font-medium text-gray-500">
                {field.label}
              </span>
            </div>

            <div className="flex items-center justify-between sm:justify-start gap-3 flex-1 pl-12 sm:pl-0">
              <span
                className={`text-sm font-semibold ${
                  field.value ? 'text-gray-900' : 'text-gray-400 italic font-normal'
                }`}
              >
                {field.value || 'Not provided'}
              </span>

              {field.badge && (
                <Chip
                  icon={<VerifiedOutlined sx={{ fontSize: 14 }} />}
                  label={field.badge}
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    bgcolor: '#f0fdfa',
                    color: '#0f766e',
                    border: '1px solid #ccfbf1',
                    '& .MuiChip-icon': { color: '#0d9488' },
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDetails;