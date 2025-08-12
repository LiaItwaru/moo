import React from 'react';
import { useSubscription } from '../contexts/SubscriptionContext';

const Subscription = () => {
  const { isSubscribed, subscription } = useSubscription();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Subscription</h1>
          <p className="card-description">Manage your premium membership</p>
        </div>
        <div className="card-content">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💎</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {isSubscribed ? 'Premium Member' : 'Upgrade to Premium'}
            </h3>
            <p className="text-gray-500 mb-4">
              {isSubscribed 
                ? 'You have access to all premium features.'
                : 'Get full access to all features for just $5/month.'
              }
            </p>
            <button className="btn-primary">
              {isSubscribed ? 'Manage Subscription' : 'Upgrade Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
