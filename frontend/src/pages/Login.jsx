import { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'sonner';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Shield,
  Heart,
  Users,
  Award,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowRight,
  UserPlus
} from 'lucide-react';
import { assets } from '../assets/assets';

const Login = () => {
  const [state, setState] = useState('Login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const navigate = useNavigate();
  const { backendUrl, token, setToken } = useContext(AppContext);

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (state === 'Sign Up' && !name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (state === 'Sign Up' && name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (state === 'Sign Up' && password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (state === 'Sign Up' && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    if (state === 'Sign Up' && !agreedToTerms) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(backendUrl + '/api/user/register', {
          name,
          email,
          password
        });

        if (data.success) {
          localStorage.setItem('token', data.token);
          setToken(data.token);
          toast.success('Account created successfully! Welcome aboard! 🎉');
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/user/login', {
          email,
          password
        });

        if (data.success) {
          localStorage.setItem('token', data.token);
          setToken(data.token);
          toast.success('Welcome back! Login successful! 👋');
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      console.error('Auth error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const switchAuthMode = () => {
    setState(state === 'Sign Up' ? 'Login' : 'Sign Up');
    setErrors({});
    setName('');
    setEmail('');
    setPassword('');
    setAgreedToTerms(false);
  };

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);

  const features = [
    { icon: Shield, text: 'Secure & Private' },
    { icon: Users, text: '100+ Expert Doctors' },
    { icon: Heart, text: '24/7 Healthcare Support' },
    { icon: Award, text: 'Certified Medical Care' }
  ];

  return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4 pt-28">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">

          {/* Left Side - Branding & Features */}
          <div className="hidden lg:flex flex-col justify-center space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-8">
                <img src={assets.logo} alt="Medical Care" className="h-12" />
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl xl:text-5xl font-bold text-foreground leading-tight">
                  Your Health Journey
                  <span className="block text-primary">Starts Here</span>
                </h1>

                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Join thousands of patients who trust us with their healthcare needs.
                  Access quality medical care anytime, anywhere.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4 pt-8">
                {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border hover:shadow-md transition-shadow">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <feature.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium text-foreground text-sm">{feature.text}</span>
                    </div>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">Happy Patients</div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">99%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Support</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Auth Form */}
          <div className="w-full max-w-md mx-auto">
            <Card className="shadow-2xl border-0 bg-card/80 backdrop-blur-sm">
              <CardHeader className="space-y-4 pb-6">
                <div className="flex items-center justify-center lg:hidden mb-4">
                  <img src={assets.logo} alt="Medical Care" className="h-10" />
                </div>

                <div className="text-center space-y-2">
                  <CardTitle className="text-2xl font-bold">
                    {state === 'Sign Up' ? 'Create Account' : 'Welcome Back'}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {state === 'Sign Up'
                        ? 'Join our healthcare community today'
                        : 'Sign in to access your healthcare dashboard'
                    }
                  </CardDescription>
                </div>

                {/* Mode Switch Badges */}
                <div className="flex bg-muted p-1 rounded-lg">
                  <Button
                      type="button"
                      variant={state === 'Login' ? 'default' : 'ghost'}
                      className="flex-1 rounded-md"
                      onClick={() => setState('Login')}
                  >
                    Sign In
                  </Button>
                  <Button
                      type="button"
                      variant={state === 'Sign Up' ? 'default' : 'ghost'}
                      className="flex-1 rounded-md"
                      onClick={() => setState('Sign Up')}
                  >
                    Sign Up
                  </Button>
                </div>
              </CardHeader>

              <CardContent>
                <form onSubmit={onSubmitHandler} className="space-y-4">
                  {/* Full Name - Sign Up Only */}
                  {state === 'Sign Up' && (
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                              id="name"
                              type="text"
                              placeholder="Enter your full name"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className={`pl-10 ${errors.name ? 'border-destructive' : ''}`}
                              required={state === 'Sign Up'}
                          />
                        </div>
                        {errors.name && (
                            <div className="flex items-center gap-2 text-sm text-destructive">
                              <AlertCircle className="h-4 w-4" />
                              {errors.name}
                            </div>
                        )}
                      </div>
                  )}

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={`pl-10 ${errors.email ? 'border-destructive' : ''}`}
                          required
                      />
                    </div>
                    {errors.email && (
                        <div className="flex items-center gap-2 text-sm text-destructive">
                          <AlertCircle className="h-4 w-4" />
                          {errors.email}
                        </div>
                    )}
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder={state === 'Sign Up' ? "Create a strong password" : "Enter your password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className={`pl-10 pr-10 ${errors.password ? 'border-destructive' : ''}`}
                          required
                      />
                      <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-1 top-1 h-8 w-8 p-0"
                          onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {errors.password && (
                        <div className="flex items-center gap-2 text-sm text-destructive">
                          <AlertCircle className="h-4 w-4" />
                          {errors.password}
                        </div>
                    )}
                    {state === 'Sign Up' && (
                        <div className="text-xs text-muted-foreground space-y-1">
                          <div className="flex items-center gap-2">
                            <CheckCircle className={`h-3 w-3 ${password.length >= 8 ? 'text-green-500' : 'text-gray-300'}`} />
                            At least 8 characters
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className={`h-3 w-3 ${/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password) ? 'text-green-500' : 'text-gray-300'}`} />
                            Contains uppercase, lowercase, and number
                          </div>
                        </div>
                    )}
                  </div>

                  {/* Terms Agreement - Sign Up Only */}
                  {state === 'Sign Up' && (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <input
                              type="checkbox"
                              id="terms"
                              checked={agreedToTerms}
                              onChange={(e) => setAgreedToTerms(e.target.checked)}
                              className="rounded border-border"
                          />
                          <Label htmlFor="terms" className="text-sm leading-relaxed">
                            I agree to the{' '}
                            <Link to="/terms" className="text-primary hover:underline">
                              Terms of Service
                            </Link>{' '}
                            and{' '}
                            <Link to="/privacy" className="text-primary hover:underline">
                              Privacy Policy
                            </Link>
                          </Label>
                        </div>
                        {errors.terms && (
                            <div className="flex items-center gap-2 text-sm text-destructive">
                              <AlertCircle className="h-4 w-4" />
                              {errors.terms}
                            </div>
                        )}
                      </div>
                  )}

                  {/* Forgot Password Link - Login Only */}
                  {state === 'Login' && (
                      <div className="text-right">
                        <Link
                            to="/forgot-password"
                            className="text-sm text-primary hover:underline"
                        >
                          Forgot your password?
                        </Link>
                      </div>
                  )}

                  {/* Submit Button */}
                  <Button
                      type="submit"
                      className="w-full py-6 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                      disabled={isLoading}
                  >
                    {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          {state === 'Sign Up' ? 'Creating Account...' : 'Signing In...'}
                        </>
                    ) : (
                        <>
                          {state === 'Sign Up' ? (
                              <>
                                <UserPlus className="mr-2 h-4 w-4" />
                                Create Account
                              </>
                          ) : (
                              <>
                                Sign In
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </>
                          )}
                        </>
                    )}
                  </Button>
                </form>
              </CardContent>

              <CardFooter className="pt-6">
                <div className="text-center w-full space-y-4">
                  <Separator />
                  <p className="text-sm text-muted-foreground">
                    {state === 'Sign Up' ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <Button
                        type="button"
                        variant="link"
                        className="p-0 h-auto text-primary font-semibold"
                        onClick={switchAuthMode}
                    >
                      {state === 'Sign Up' ? 'Sign in here' : 'Create one now'}
                    </Button>
                  </p>

                  <div className="text-xs text-muted-foreground">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Shield className="h-4 w-4" />
                      <span>Your data is protected and secure</span>
                    </div>
                    <p>
                      By continuing, you acknowledge that you have read and understood our{' '}
                      <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                    </p>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
  );
};

export default Login;