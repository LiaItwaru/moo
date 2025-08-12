import React from 'react';

const Settings = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Settings</h1>
          <p className="card-description">Manage your account preferences</p>
        </div>
        <div className="card-content">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚙️</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Account settings</h3>
            <p className="text-gray-500 mb-4">
              Manage your profile, notifications, and subscription settings.
            </p>
            <button className="btn-primary">
              Manage Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
