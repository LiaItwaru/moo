import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Profile</h1>
          <p className="card-description">Manage your professional profile</p>
        </div>
        <div className="card-content">
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-white">👤</span>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              {user?.firstName} {user?.lastName}
            </h3>
            <p className="text-gray-500 mb-4 capitalize">
              {user?.userType} • {user?.company}
            </p>
            <button className="btn-primary">
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
