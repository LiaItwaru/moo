import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { subscriptionsAPI } from '../services/api';
import { Subscription } from '../types';

interface SubscriptionContextType {
  isSubscribed: boolean;
  subscription: Subscription | null;
  loading: boolean;
  refreshSubscription: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType>({
  isSubscribed: false,
  subscription: null,
  loading: false,
  refreshSubscription: async () => {},
});

export const SubscriptionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const refreshSubscription = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const response = await subscriptionsAPI.getSubscriptionStatus();
      setIsSubscribed(response.data.isSubscribed);
      setSubscription(response.data.subscription);
    } catch (error) {
      console.error('Failed to fetch subscription status:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      refreshSubscription();
    } else {
      setIsSubscribed(false);
      setSubscription(null);
      setLoading(false);
    }
  }, [user]);

  return (
    <SubscriptionContext.Provider value={{
      isSubscribed,
      subscription,
      loading,
      refreshSubscription,
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};
