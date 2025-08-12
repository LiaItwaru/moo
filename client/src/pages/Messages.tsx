import React from 'react';

const Messages = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Messages</h1>
          <p className="card-description">Connect with other professionals</p>
        </div>
        <div className="card-content">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💬</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Real-time messaging</h3>
            <p className="text-gray-500 mb-4">
              Send direct messages to other realtors and mortgage loan originators.
            </p>
            <button className="btn-primary">
              Start a Conversation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
