import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  Clock,
  Heart,
  Shield,
  Award,
  ArrowRight
} from 'lucide-react';
import { assets } from '../assets/assets';
import { toast } from "sonner";

const Footer = () => {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    if (email) {
      toast.success("Thank you for subscribing to our newsletter!");
      e.target.reset();
    }
  };

  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Our Doctors', href: '/doctors' },
    { name: 'Services', href: '/services' },
    { name: 'Careers', href: '/careers' },
    { name: 'News & Updates', href: '/news' }
  ];

  const supportLinks = [
    { name: 'Help Center', href: '/help' },
    { name: 'Contact Support', href: '/contact' },
    { name: 'Book Appointment', href: '/doctors' },
    { name: 'Patient Portal', href: '/login' },
    { name: 'Insurance', href: '/insurance' }
  ];

  return (
      <footer className="bg-gradient-to-br from-muted/30 to-muted/50 mt-12">
        <div className="container-width section-padding">
          {/* Top Section with Stats */}
          <div className="py-8">
            {/* Main Footer Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Company Info */}
              <div className="lg:col-span-4">
                <div className="mb-6">
                  <img className="h-10 w-auto mb-4" src={assets.logo} alt="Medical Care" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Providing exceptional healthcare services with compassion, expertise, and
                    cutting-edge technology. Your health and wellness are our top priorities.
                  </p>
                </div>

                {/* Contact Info */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-foreground font-medium">+1 (555) 123-4567</p>
                      <p className="text-muted-foreground text-xs">24/7 Emergency Line</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-foreground font-medium">Mon - Fri: 8:00 AM - 6:00 PM</p>
                      <p className="text-muted-foreground text-xs">Sat - Sun: 9:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Links Sections */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Company Links */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Company</h3>
                  <ul className="space-y-3">
                    {companyLinks.map((link) => (
                        <li key={link.name}>
                          <a
                              href={link.href}
                              className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm flex items-center gap-2 group"
                          >
                            {link.name}
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                          </a>
                        </li>
                    ))}
                  </ul>
                </div>

                {/* Support Links */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Patient Support</h3>
                  <ul className="space-y-3">
                    {supportLinks.map((link) => (
                        <li key={link.name}>
                          <a
                              href={link.href}
                              className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm flex items-center gap-2 group"
                          >
                            {link.name}
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                          </a>
                        </li>
                    ))}
                  </ul>

                  {/* Emergency Badge */}
                  <div className="mt-6">
                    <Badge className="bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20 select-none">
                      <Phone className="w-3 h-3 mr-1" />
                      Emergency: 911
                    </Badge>
                  </div>
                </div>

                {/* Newsletter */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Stay Updated</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Subscribe to our newsletter for health tips, medical updates, and appointment reminders.
                  </p>

                  <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                    <Input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        className="bg-background border-border"
                        required
                    />
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                      <Mail className="w-4 h-4 mr-2" />
                      Subscribe
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <Separator className="bg-border" />

          {/* Bottom Section */}
          <div className="py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <p>© {currentYear} Medical Care. All rights reserved.</p>
                <div className="hidden md:flex items-center gap-4">
                  <Badge variant="outline" className="text-xs select-none">
                    <Shield className="w-3 h-3 mr-1" />
                    HIPAA Compliant
                  </Badge>
                  <Badge variant="outline" className="text-xs select-none">
                    <Award className="w-3 h-3 mr-1" />
                    JCI Accredited
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                <span>for better healthcare</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
  );
};

export default Footer;