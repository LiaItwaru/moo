# Realtor Connect - Social Media Platform

A modern social media platform designed specifically for realtors and mortgage loan originators to connect, network, and grow their businesses.

## Features

- 🔐 Secure authentication system
- 💳 Monthly subscription ($5/month) with Stripe integration
- 📱 Modern, responsive design (Instagram/Reddit inspired)
- 👥 User profiles with professional information
- 📝 Post creation and sharing
- 💬 Real-time messaging
- 🔍 Advanced search and filtering
- 📊 Analytics dashboard
- 📱 Mobile-friendly interface

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT tokens
- **Payments**: Stripe
- **Real-time**: Socket.io
- **File Upload**: Cloudinary

## Quick Start

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd realtor-connect
   npm run install-all
   ```

2. **Set up environment variables:**
   Create `.env` files in both `server/` and `client/` directories with your configuration.

3. **Start development servers:**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## Environment Variables

### Server (.env)
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

### Client (.env)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## Project Structure

```
realtor-connect/
├── client/                 # React frontend
├── server/                 # Node.js backend
├── package.json           # Root package.json
└── README.md             # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details
