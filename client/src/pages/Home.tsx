import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-gray-600">
          Connect with fellow real estate professionals and stay updated with the latest insights.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main feed */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Recent Posts</h2>
              <p className="card-description">Latest updates from your network</p>
            </div>
            <div className="card-content">
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📝</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
                <p className="text-gray-500 mb-4">
                  Start connecting with other professionals to see their posts here.
                </p>
                <button className="btn-primary">
                  Create Your First Post
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick actions */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold">Quick Actions</h3>
            </div>
            <div className="card-content space-y-3">
              <button className="w-full btn-primary btn-sm">
                Create Post
              </button>
              <button className="w-full btn-outline btn-sm">
                Find Professionals
              </button>
              <button className="w-full btn-outline btn-sm">
                View Messages
              </button>
            </div>
          </div>

          {/* Suggested connections */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold">Suggested Connections</h3>
            </div>
            <div className="card-content">
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">👥</span>
                </div>
                <p className="text-gray-500 text-sm">
                  Start following other professionals to see suggestions here.
                </p>
              </div>
            </div>
          </div>

          {/* Recent activity */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold">Recent Activity</h3>
            </div>
            <div className="card-content">
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">📊</span>
                </div>
                <p className="text-gray-500 text-sm">
                  Your activity will appear here as you use the platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
