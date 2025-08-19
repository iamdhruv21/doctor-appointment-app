import { useContext, useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Menu,
  X,
  ChevronDown,
  User,
  Calendar,
  LogOut,
  Settings,
  Bell,
  Phone,
  UserPlus
} from 'lucide-react';
import { assets } from '../assets/assets';
import { toast } from "sonner";

const Navbar = () => {
  const navigate = useNavigate();
  // const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const { token, setToken, userData } = useContext(AppContext);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setToken(false);
    toast.success("Logged out successfully!");
    navigate('/');
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/doctors', label: 'Doctors' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' }
  ];

  const getUserInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
  };

  return (
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
              ? 'bg-background/95 backdrop-blur-lg border-b border-border shadow-sm'
              : 'bg-background/80 backdrop-blur-sm'
      }`}>
        <div className="container-width section-padding">
          <nav className="flex items-center justify-between py-4">
            {/* Logo */}
            <div
                onClick={() => navigate('/')}
                className="cursor-pointer transition-transform duration-200 hover:scale-105"
            >
              <img
                  className="h-8 w-auto md:h-10"
                  src={assets.logo}
                  alt="Medical Care Logo"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                  <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                          `relative px-3 py-2 text-sm font-medium transition-all duration-200 hover:text-primary ${
                              isActive
                                  ? 'text-primary'
                                  : 'text-muted-foreground hover:text-foreground'
                          }`
                      }
                  >
                    {({ isActive }) => (
                        <>
                          {item.label}
                          {isActive && (
                              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full animate-scale-in" />
                          )}
                        </>
                    )}
                  </NavLink>
              ))}
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-3">
              {/* Emergency Contact - Desktop only */}
              <div className="hidden xl:flex items-center gap-4 mr-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="font-medium">Emergency: +1-911</span>
                </div>
              </div>

              {token && userData ? (
                  <div className="flex items-center gap-3">
                    {/* Notifications - Desktop only */}
                    <Button
                        variant="ghost"
                        size="sm"
                        className="hidden md:flex relative hover:bg-accent"
                    >
                      <Bell className="w-4 h-4" />
                      <Badge className="absolute -top-1 -right-1 w-2 h-2 p-0 bg-destructive"></Badge>
                    </Button>

                    {/* User Menu */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="flex items-center gap-2 p-2 hover:bg-accent rounded-full">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={userData.image} alt={userData.name} />
                            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                              {getUserInitials(userData.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="hidden md:flex flex-col items-start">
                            <span className="text-sm font-medium text-foreground">{userData.name}</span>
                            <span className="text-xs text-muted-foreground">Patient</span>
                          </div>
                          <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-56 mr-4" align="end">
                        <div className="flex items-center gap-2 p-2">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={userData.image} alt={userData.name} />
                            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                              {getUserInitials(userData.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="text-sm font-medium">{userData.name}</span>
                            <span className="text-xs text-muted-foreground">{userData.email}</span>
                          </div>
                        </div>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            onClick={() => navigate('/my-profile')}
                            className="cursor-pointer"
                        >
                          <User className="w-4 h-4 mr-2" />
                          My Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={() => navigate('/my-appointments')}
                            className="cursor-pointer"
                        >
                          <Calendar className="w-4 h-4 mr-2" />
                          My Appointments
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">
                          <Settings className="w-4 h-4 mr-2" />
                          Settings
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            onClick={logout}
                            className="cursor-pointer text-destructive focus:text-destructive"
                        >
                          <LogOut className="w-4 h-4 mr-2" />
                          Sign Out
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
              ) : (
                  <div className="hidden md:flex items-center gap-3">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/login')}
                        className="text-muted-foreground hover:text-foreground"
                    >
                      Sign In
                    </Button>
                    <Button
                        onClick={() => navigate('/login')}
                        className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6"
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Get Started
                    </Button>
                  </div>
              )}

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" className="lg:hidden p-2">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:w-80 p-0">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between p-6 border-b border-border">
                    <img src={assets.logo} className="h-8" alt="Logo" />
                    <SheetClose asChild>
                      <Button variant="ghost" size="sm">
                        <X className="w-5 h-5" />
                      </Button>
                    </SheetClose>
                  </div>

                  <div className="p-6">
                    {/* User Info - Mobile */}
                    {token && userData && (
                        <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg mb-6">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={userData.image} alt={userData.name} />
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              {getUserInitials(userData.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-foreground">{userData.name}</p>
                            <p className="text-sm text-muted-foreground">{userData.email}</p>
                          </div>
                        </div>
                    )}

                    {/* Mobile Navigation */}
                    <nav className="space-y-2">
                      {navItems.map((item) => (
                          <SheetClose key={item.path} asChild>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                        isActive
                                            ? 'bg-primary text-primary-foreground'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                    }`
                                }
                            >
                              {item.label}
                            </NavLink>
                          </SheetClose>
                      ))}
                    </nav>

                    {/* Mobile User Actions */}
                    {token && userData ? (
                        <div className="mt-8 pt-6 border-t border-border space-y-2">
                          <SheetClose asChild>
                            <Button
                                variant="ghost"
                                onClick={() => navigate('/my-profile')}
                                className="w-full justify-start"
                            >
                              <User className="w-4 h-4 mr-3" />
                              My Profile
                            </Button>
                          </SheetClose>
                          <SheetClose asChild>
                            <Button
                                variant="ghost"
                                onClick={() => navigate('/my-appointments')}
                                className="w-full justify-start"
                            >
                              <Calendar className="w-4 h-4 mr-3" />
                              My Appointments
                            </Button>
                          </SheetClose>
                          <Button
                              variant="ghost"
                              onClick={logout}
                              className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <LogOut className="w-4 h-4 mr-3" />
                            Sign Out
                          </Button>
                        </div>
                    ) : (
                        <div className="mt-8 pt-6 border-t border-border space-y-3">
                          <SheetClose asChild>
                            <Button
                                variant="outline"
                                onClick={() => navigate('/login')}
                                className="w-full"
                            >
                              Sign In
                            </Button>
                          </SheetClose>
                          <SheetClose asChild>
                            <Button
                                onClick={() => navigate('/login')}
                                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                            >
                              <UserPlus className="w-4 h-4 mr-2" />
                              Get Started
                            </Button>
                          </SheetClose>
                        </div>
                    )}

                    {/* Emergency Contact - Mobile */}
                    <div className="mt-6 p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                      <div className="flex items-center gap-2 text-destructive">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm font-medium">Emergency: +1-911</span>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </nav>
        </div>
      </header>
  );
};

export default Navbar;