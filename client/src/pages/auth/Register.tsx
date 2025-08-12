import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  Building, 
  MapPin, 
  Phone,
  Award,
  Calendar,
  ArrowLeft,
  ArrowRight,
  Check
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { toast } from 'react-hot-toast';
import { RegisterData } from '../../types';

const Register = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState<'realtor' | 'mlo'>('realtor');
  const { register: registerUser, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<RegisterData>({
    mode: 'onChange',
  });

  const watchedValues = watch();

  const onSubmit = async (data: RegisterData) => {
    try {
      await registerUser(data);
      toast.success('Account created successfully!');
      navigate('/');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  const handleInputFocus = () => {
    if (error) clearError();
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return watchedValues.email && watchedValues.password && watchedValues.firstName && watchedValues.lastName;
      case 2:
        return watchedValues.userType && watchedValues.company;
      case 3:
        return true; // Optional fields
      default:
        return false;
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step <= currentStep
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-600'
            }`}
          >
            {step < currentStep ? <Check className="w-4 h-4" /> : step}
          </div>
          {step < 3 && (
            <div
              className={`w-12 h-1 mx-2 ${
                step < currentStep ? 'bg-primary-600' : 'bg-gray-200'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">I am a</label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setUserType('realtor')}
            className={`p-4 rounded-lg border-2 transition-all ${
              userType === 'realtor'
                ? 'border-primary-600 bg-primary-50 text-primary-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Building className="w-6 h-6 mx-auto mb-2" />
            <span className="font-medium">Realtor</span>
          </button>
          <button
            type="button"
            onClick={() => setUserType('mlo')}
            className={`p-4 rounded-lg border-2 transition-all ${
              userType === 'mlo'
                ? 'border-primary-600 bg-primary-50 text-primary-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Award className="w-6 h-6 mx-auto mb-2" />
            <span className="font-medium">Mortgage Loan Originator</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="firstName" className="text-sm font-medium text-gray-700">
            First name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              {...register('firstName', { required: 'First name is required' })}
              type="text"
              id="firstName"
              className="input pl-10"
              placeholder="John"
              onFocus={handleInputFocus}
            />
          </div>
          {errors.firstName && (
            <p className="text-sm text-error-600">{errors.firstName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="lastName" className="text-sm font-medium text-gray-700">
            Last name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              {...register('lastName', { required: 'Last name is required' })}
              type="text"
              id="lastName"
              className="input pl-10"
              placeholder="Doe"
              onFocus={handleInputFocus}
            />
          </div>
          {errors.lastName && (
            <p className="text-sm text-error-600">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email address
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            type="email"
            id="email"
            className="input pl-10"
            placeholder="john@example.com"
            onFocus={handleInputFocus}
          />
        </div>
        {errors.email && (
          <p className="text-sm text-error-600">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-medium text-gray-700">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
            type={showPassword ? 'text' : 'password'}
            id="password"
            className="input pl-10 pr-10"
            placeholder="Create a strong password"
            onFocus={handleInputFocus}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm text-error-600">{errors.password.message}</p>
        )}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="company" className="text-sm font-medium text-gray-700">
          Company name
        </label>
        <div className="relative">
          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            {...register('company', { required: 'Company name is required' })}
            type="text"
            id="company"
            className="input pl-10"
            placeholder="Your company name"
            onFocus={handleInputFocus}
          />
        </div>
        {errors.company && (
          <p className="text-sm text-error-600">{errors.company.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="licenseNumber" className="text-sm font-medium text-gray-700">
          License number
        </label>
        <div className="relative">
          <Award className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            {...register('licenseNumber')}
            type="text"
            id="licenseNumber"
            className="input pl-10"
            placeholder="Your license number (optional)"
            onFocus={handleInputFocus}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="phone" className="text-sm font-medium text-gray-700">
          Phone number
        </label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            {...register('phone')}
            type="tel"
            id="phone"
            className="input pl-10"
            placeholder="(555) 123-4567"
            onFocus={handleInputFocus}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <label htmlFor="city" className="text-sm font-medium text-gray-700">
            City
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              {...register('location.city')}
              type="text"
              id="city"
              className="input pl-10"
              placeholder="City"
              onFocus={handleInputFocus}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="state" className="text-sm font-medium text-gray-700">
            State
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              {...register('location.state')}
              type="text"
              id="state"
              className="input pl-10"
              placeholder="State"
              onFocus={handleInputFocus}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="zipCode" className="text-sm font-medium text-gray-700">
            ZIP Code
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              {...register('location.zipCode')}
              type="text"
              id="zipCode"
              className="input pl-10"
              placeholder="ZIP"
              onFocus={handleInputFocus}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="bio" className="text-sm font-medium text-gray-700">
          Bio
        </label>
        <textarea
          {...register('bio')}
          id="bio"
          rows={3}
          className="textarea"
          placeholder="Tell us about yourself and your expertise..."
          onFocus={handleInputFocus}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="yearsOfExperience" className="text-sm font-medium text-gray-700">
          Years of experience
        </label>
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            {...register('yearsOfExperience', { valueAsNumber: true })}
            type="number"
            id="yearsOfExperience"
            min="0"
            max="50"
            className="input pl-10"
            placeholder="5"
            onFocus={handleInputFocus}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Specialties (optional)
        </label>
        <div className="grid grid-cols-2 gap-2">
          {['Residential', 'Commercial', 'Investment', 'First-time Buyers', 'Luxury', 'Foreclosures'].map((specialty) => (
            <label key={specialty} className="flex items-center space-x-2">
              <input
                type="checkbox"
                value={specialty}
                {...register('specialties')}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">{specialty}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Subscription Info */}
      <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
          <div>
            <h4 className="font-medium text-primary-900">Free Trial</h4>
            <p className="text-sm text-primary-700">
              Start with a free trial, then $5/month for full access
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-primary-800 text-white p-12 flex-col justify-between">
        <div className="space-y-8">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Building className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold">Realtor Connect</h1>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-4xl font-bold leading-tight">
              Join the Professional Network
            </h2>
            <p className="text-xl text-primary-100 leading-relaxed">
              Connect with fellow real estate professionals, share insights, 
              and grow your business with our exclusive platform.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <span className="text-lg">Free to join and start networking</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <span className="text-lg">$5/month for premium features</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <span className="text-lg">Cancel anytime, no commitment</span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-primary-200 text-sm">
            Already have an account? Sign in to continue
          </p>
        </div>
      </div>

      {/* Right Side - Registration Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center space-y-4">
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <Building className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Realtor Connect</h1>
            </div>
            <p className="text-gray-600">Create your professional account</p>
          </div>

          {/* Desktop Header */}
          <div className="hidden lg:block space-y-2">
            <h2 className="text-3xl font-bold text-gray-900">Create account</h2>
            <p className="text-gray-600">Join thousands of real estate professionals</p>
          </div>

          {/* Step Indicator */}
          {renderStepIndicator()}

          {/* Registration Form */}
          <div className="card">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-error-50 border border-error-200 rounded-md">
                  <p className="text-sm text-error-600">{error}</p>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="btn-outline btn-md"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </button>
                )}

                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!isStepValid(currentStep)}
                    className="btn-primary btn-md ml-auto"
                  >
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading || !isValid}
                    className="btn-primary btn-md ml-auto"
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <div className="spinner"></div>
                        <span>Creating account...</span>
                      </div>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Sign In Link */}
          <div className="text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-medium text-primary-600 hover:text-primary-700 transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
