export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  profileImage?: string;
  userType: 'realtor' | 'mlo';
  licenseNumber?: string;
  company?: string;
  phone?: string;
  location?: {
    city: string;
    state: string;
    zipCode: string;
  };
  bio?: string;
  specialties?: string[];
  yearsOfExperience?: number;
  isSubscribed: boolean;
  subscriptionId?: string;
  stripeCustomerId?: string;
  followers: User[];
  following: User[];
  isVerified: boolean;
  isActive: boolean;
  lastActive: Date;
  createdAt: Date;
  updatedAt: Date;
  followerCount?: number;
  followingCount?: number;
  fullName?: string;
}

export interface Post {
  _id: string;
  author: User;
  content: string;
  images?: string[];
  postType: 'general' | 'property' | 'market_update' | 'networking' | 'success_story';
  tags?: string[];
  likes: User[];
  comments: Comment[];
  shares: number;
  views: number;
  isPublic: boolean;
  location?: {
    city: string;
    state: string;
  };
  propertyDetails?: {
    price?: number;
    bedrooms?: number;
    bathrooms?: number;
    squareFeet?: number;
    propertyType?: string;
    address?: string;
  };
  createdAt: Date;
  updatedAt: Date;
  likeCount?: number;
  commentCount?: number;
}

export interface Comment {
  _id: string;
  post: string;
  author: User;
  content: string;
  likes: User[];
  replies: Comment[];
  parentComment?: string;
  createdAt: Date;
  updatedAt: Date;
  likeCount?: number;
  replyCount?: number;
}

export interface Message {
  _id: string;
  sender: User;
  recipient: User;
  content: string;
  messageType: 'text' | 'image' | 'file';
  attachments?: string[];
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Conversation {
  _id: string;
  lastMessage: Message;
  unreadCount: number;
}

export interface Subscription {
  id: string;
  status: string;
  currentPeriodEnd: number;
  cancelAtPeriodEnd: boolean;
  amount: number;
  currency: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  pagination?: Pagination;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  userType: 'realtor' | 'mlo';
  licenseNumber?: string;
  company?: string;
  phone?: string;
  location?: {
    city: string;
    state: string;
    zipCode: string;
  };
  bio?: string;
  specialties?: string[];
  yearsOfExperience?: number;
}

export interface CreatePostData {
  content: string;
  postType?: 'general' | 'property' | 'market_update' | 'networking' | 'success_story';
  tags?: string[];
  images?: string[];
  isPublic?: boolean;
  location?: {
    city: string;
    state: string;
  };
  propertyDetails?: {
    price?: number;
    bedrooms?: number;
    bathrooms?: number;
    squareFeet?: number;
    propertyType?: string;
    address?: string;
  };
}

export interface CreateCommentData {
  content: string;
  parentCommentId?: string;
}

export interface SendMessageData {
  recipientId: string;
  content: string;
  messageType?: 'text' | 'image' | 'file';
  attachments?: string[];
}

export interface SearchFilters {
  q?: string;
  userType?: 'realtor' | 'mlo';
  location?: string;
  specialties?: string;
  postType?: 'general' | 'property' | 'market_update' | 'networking' | 'success_story';
  tags?: string;
  page?: number;
  limit?: number;
}

export interface Notification {
  _id: string;
  recipient: string;
  sender: User;
  type: 'like' | 'comment' | 'follow' | 'message' | 'mention';
  post?: string;
  comment?: string;
  message?: string;
  isRead: boolean;
  createdAt: Date;
}

export interface SocketEvent {
  type: string;
  data: any;
}

export interface FileUploadResponse {
  url: string;
  publicId: string;
}

export interface StripeSubscriptionData {
  subscriptionId: string;
  clientSecret: string;
}

export interface ErrorResponse {
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
