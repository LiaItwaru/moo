import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  User, 
  Post, 
  Comment, 
  Message, 
  Conversation, 
  Subscription,
  LoginCredentials,
  RegisterData,
  CreatePostData,
  CreateCommentData,
  SendMessageData,
  SearchFilters,
  ApiResponse,
  Pagination
} from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth API
  auth = {
    login: (credentials: LoginCredentials): Promise<AxiosResponse<{ token: string; user: User }>> =>
      this.api.post('/auth/login', credentials),

    register: (userData: RegisterData): Promise<AxiosResponse<{ token: string; user: User }>> =>
      this.api.post('/auth/register', userData),

    getCurrentUser: (): Promise<AxiosResponse<{ user: User }>> =>
      this.api.get('/auth/me'),

    updateProfile: (data: Partial<User>): Promise<AxiosResponse<{ user: User }>> =>
      this.api.put('/auth/profile', data),

    changePassword: (currentPassword: string, newPassword: string): Promise<AxiosResponse<{ message: string }>> =>
      this.api.put('/auth/change-password', { currentPassword, newPassword }),

    logout: (): Promise<AxiosResponse<{ message: string }>> =>
      this.api.post('/auth/logout'),
  };

  // Users API
  users = {
    getUser: (userId: string): Promise<AxiosResponse<{ user: User }>> =>
      this.api.get(`/users/${userId}`),

    searchUsers: (filters: SearchFilters): Promise<AxiosResponse<{ users: User[]; pagination: Pagination }>> =>
      this.api.get('/users/search', { params: filters }),

    followUser: (userId: string): Promise<AxiosResponse<{ message: string }>> =>
      this.api.post(`/users/${userId}/follow`),

    unfollowUser: (userId: string): Promise<AxiosResponse<{ message: string }>> =>
      this.api.delete(`/users/${userId}/follow`),

    getFollowers: (userId: string, page = 1, limit = 20): Promise<AxiosResponse<{ followers: User[]; pagination: Pagination }>> =>
      this.api.get(`/users/${userId}/followers`, { params: { page, limit } }),

    getFollowing: (userId: string, page = 1, limit = 20): Promise<AxiosResponse<{ following: User[]; pagination: Pagination }>> =>
      this.api.get(`/users/${userId}/following`, { params: { page, limit } }),

    getSuggestions: (): Promise<AxiosResponse<{ suggestions: User[] }>> =>
      this.api.get('/users/suggestions'),
  };

  // Posts API
  posts = {
    createPost: (postData: CreatePostData): Promise<AxiosResponse<{ post: Post }>> =>
      this.api.post('/posts', postData),

    getPosts: (filters: SearchFilters): Promise<AxiosResponse<{ posts: Post[]; pagination: Pagination }>> =>
      this.api.get('/posts', { params: filters }),

    getPost: (postId: string): Promise<AxiosResponse<{ post: Post }>> =>
      this.api.get(`/posts/${postId}`),

    updatePost: (postId: string, postData: Partial<CreatePostData>): Promise<AxiosResponse<{ post: Post }>> =>
      this.api.put(`/posts/${postId}`, postData),

    deletePost: (postId: string): Promise<AxiosResponse<{ message: string }>> =>
      this.api.delete(`/posts/${postId}`),

    likePost: (postId: string): Promise<AxiosResponse<{ message: string; likes: User[]; likeCount: number }>> =>
      this.api.post(`/posts/${postId}/like`),

    addComment: (postId: string, commentData: CreateCommentData): Promise<AxiosResponse<{ comment: Comment }>> =>
      this.api.post(`/posts/${postId}/comments`, commentData),

    getComments: (postId: string, page = 1, limit = 20): Promise<AxiosResponse<{ comments: Comment[]; pagination: Pagination }>> =>
      this.api.get(`/posts/${postId}/comments`, { params: { page, limit } }),

    searchPosts: (filters: SearchFilters): Promise<AxiosResponse<{ posts: Post[]; pagination: Pagination }>> =>
      this.api.get('/posts/search', { params: filters }),
  };

  // Messages API
  messages = {
    sendMessage: (messageData: SendMessageData): Promise<AxiosResponse<{ message: Message }>> =>
      this.api.post('/messages', messageData),

    getConversation: (userId: string, page = 1, limit = 50): Promise<AxiosResponse<{ messages: Message[]; pagination: Pagination }>> =>
      this.api.get(`/messages/conversation/${userId}`, { params: { page, limit } }),

    getConversations: (): Promise<AxiosResponse<{ conversations: Conversation[] }>> =>
      this.api.get('/messages/conversations'),

    markAsRead: (userId: string): Promise<AxiosResponse<{ message: string }>> =>
      this.api.put(`/messages/read/${userId}`),

    getUnreadCount: (): Promise<AxiosResponse<{ unreadCount: number }>> =>
      this.api.get('/messages/unread/count'),

    deleteMessage: (messageId: string): Promise<AxiosResponse<{ message: string }>> =>
      this.api.delete(`/messages/${messageId}`),
  };

  // Subscriptions API
  subscriptions = {
    createSubscription: (): Promise<AxiosResponse<{ subscriptionId: string; clientSecret: string }>> =>
      this.api.post('/subscriptions/create'),

    cancelSubscription: (): Promise<AxiosResponse<{ message: string }>> =>
      this.api.post('/subscriptions/cancel'),

    reactivateSubscription: (): Promise<AxiosResponse<{ message: string }>> =>
      this.api.post('/subscriptions/reactivate'),

    getSubscriptionStatus: (): Promise<AxiosResponse<{ isSubscribed: boolean; subscription: Subscription | null }>> =>
      this.api.get('/subscriptions/status'),
  };

  // File upload
  uploadFile = async (file: File): Promise<{ url: string; publicId: string }> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  };

  // Health check
  healthCheck = (): Promise<AxiosResponse<{ status: string; message: string }>> =>
    this.api.get('/health');
}

export const apiService = new ApiService();

// Export individual API modules for easier imports
export const authAPI = apiService.auth;
export const usersAPI = apiService.users;
export const postsAPI = apiService.posts;
export const messagesAPI = apiService.messages;
export const subscriptionsAPI = apiService.subscriptions;
