import { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Circle, Star, Users, Calendar, Shield, Clock } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { assets, specialityData } from '../assets/assets';

const Home = () => {
    const navigate = useNavigate();
    const { doctors } = useContext(AppContext);

    return (
        <div className="min-h-screen mt-24">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary/90">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>

                <div className="relative container-width section-padding">
                    <div className="flex flex-col lg:flex-row items-center min-h-[500px] py-12 lg:py-8">
                        {/* Left Content */}
                        <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0 lg:pr-12">
                            <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30 p-2 select-none rounded-full">
                                <Shield className="w-4 h-4 mr-2" />
                                Trusted Healthcare Platform
                            </Badge>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-200 mb-6 leading-tight">
                                Your Health,
                                <span className="block text-white">Our Priority</span>
                            </h1>

                            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed">
                                Connect with trusted healthcare professionals and book appointments
                                with ease. Quality care is just a click away.
                            </p>

                            {/* Stats */}
                            <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
                                <div className="text-center">
                                    <div className="flex items-center gap-2 mb-1">
                                        <img className="w-12 h-12 rounded-full object-cover" src={assets.group_profiles} alt="Doctors" />
                                        <div className="text-white">
                                            <div className="text-2xl font-bold">100+</div>
                                            <div className="text-sm text-white/80">Expert Doctors</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-white">
                                        <div className="text-2xl font-bold">24/7</div>
                                        <div className="text-sm text-white/80">Available</div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-white">
                                        <div className="text-2xl font-bold">50K+</div>
                                        <div className="text-sm text-white/80">Happy Patients</div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Button
                                    asChild
                                    size="lg"
                                    className="bg-white text-primary hover:bg-white/90 px-8 py-6 rounded-full text-base font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                                >
                                    <a href="#speciality" className="flex items-center gap-2">
                                        <Calendar className="w-5 h-5" />
                                        Book Appointment
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </Button>

                                <Button
                                    variant="outline"
                                    size="lg"
                                    onClick={() => navigate('/about')}
                                    className="bg-transparent text-white hover:text-white border-white/30 hover:bg-white/10 px-8 py-6 rounded-full text-base font-semibold"
                                >
                                    Learn More
                                </Button>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="flex-1 relative max-w-lg lg:max-w-none">
                            <div className="relative">
                                <img
                                    className="w-full h-auto object-contain drop-shadow-2xl"
                                    src={assets.header_img}
                                    alt="Healthcare Professional"
                                />
                                {/* Floating Cards */}
                                <div className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg animate-pulse">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-primary" />
                                        <span className="text-sm font-medium text-foreground">24/7 Support</span>
                                    </div>
                                </div>
                                <div className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg animate-pulse" style={{ animationDelay: '1s' }}>
                                    <div className="flex items-center gap-2">
                                        <Star className="w-4 h-4 text-yellow-500" />
                                        <span className="text-sm font-medium text-foreground">4.9★ Rating</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specialities Section */}
            <section id="speciality" className="py-20 bg-background">
                <div className="container-width section-padding">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Find Care by Speciality
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Browse through our comprehensive list of medical specialities
                            and find the right care for your needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
                        {specialityData.map((item, index) => (
                            <Card
                                key={index}
                                asChild
                                className="group cursor-pointer border-2 border-transparent hover:border-primary/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-card"
                            >
                                <Link to={`/doctors/${item.speciality}`} onClick={() => window.scrollTo(0, 0)}>
                                    <CardContent className="p-6 text-center">
                                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                            <img
                                                className="w-8 h-8 object-contain"
                                                src={item.image}
                                                alt={item.speciality}
                                            />
                                        </div>
                                        <h3 className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">
                                            {item.speciality}
                                        </h3>
                                    </CardContent>
                                </Link>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Doctors Section */}
            <section className="py-20 bg-muted/30">
                <div className="container-width section-padding">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Meet Our Top Doctors
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Experienced healthcare professionals ready to provide
                            you with the best medical care.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {doctors.slice(0, 8).map((doctor, index) => (
                            <Card
                                key={index}
                                onClick={() => {
                                    navigate(`/appointment/${doctor._id}`);
                                    window.scrollTo(0, 0);
                                }}
                                className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md"
                            >
                                <CardHeader className="p-0 relative">
                                    <img
                                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                                        src={doctor.image}
                                        alt={doctor.name}
                                    />
                                    <div className="absolute top-3 right-3">
                                        <Badge
                                            className={`${doctor.available
                                                ? 'bg-green-500 hover:bg-green-600 text-white'
                                                : 'bg-gray-500 hover:bg-gray-600 text-white'
                                            } shadow-lg`}
                                        >
                                            <Circle className="w-2 h-2 mr-1 fill-current" />
                                            {doctor.available ? 'Available' : 'Busy'}
                                        </Badge>
                                    </div>
                                </CardHeader>

                                <CardContent className="p-6">
                                    <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                                        {doctor.name}
                                    </h3>
                                    <p className="text-muted-foreground mb-3">{doctor.speciality}</p>

                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                            <span>4.8</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Users className="w-4 h-4" />
                                            <span>200+ patients</span>
                                        </div>
                                    </div>

                                    <Button
                                        className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
                                        size="sm"
                                    >
                                        Book Now
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Button
                            onClick={() => {
                                navigate('/doctors');
                                window.scrollTo(0, 0);
                            }}
                            variant="outline"
                            size="lg"
                            className="px-8 py-6 rounded-full border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary font-semibold"
                        >
                            View All Doctors
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>
            </section>

            {/* CTA Banner Section */}
            <section className="py-20 bg-primary">
                <div className="container-width section-padding">
                    <Card className="bg-gradient-to-br from-card to-card/95 border-0 shadow-2xl overflow-hidden">
                        <CardContent className="p-0">
                            <div className="flex flex-col lg:flex-row items-center">
                                {/* Left Content */}
                                <div className="flex-1 p-8 lg:p-16">
                                    <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
                                        Get Started Today
                                    </Badge>

                                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                                        Ready to Take Control of
                                        <span className="block text-primary">Your Health?</span>
                                    </h2>

                                    <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                                        Join thousands of satisfied patients who trust us with their healthcare needs.
                                        Create your account and book your first appointment today.
                                    </p>

                                    {/* Features */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                                <Calendar className="w-4 h-4 text-primary" />
                                            </div>
                                            <span className="text-foreground font-medium">Easy Scheduling</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                                <Shield className="w-4 h-4 text-primary" />
                                            </div>
                                            <span className="text-foreground font-medium">Secure & Private</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                                <Clock className="w-4 h-4 text-primary" />
                                            </div>
                                            <span className="text-foreground font-medium">24/7 Support</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                                <Users className="w-4 h-4 text-primary" />
                                            </div>
                                            <span className="text-foreground font-medium">Expert Care</span>
                                        </div>
                                    </div>

                                    <Button
                                        onClick={() => {
                                            navigate('/login');
                                            window.scrollTo(0, 0);
                                        }}
                                        size="lg"
                                        className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-full text-base font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                                    >
                                        <Users className="w-5 h-5 mr-2" />
                                        Create Account
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </div>

                                {/* Right Image */}
                                <div className="lg:w-2/5 relative p-8 lg:p-0">
                                    <div className="relative">
                                        <img
                                            className="w-full h-auto object-contain max-w-md mx-auto lg:max-w-none"
                                            src={assets.appointment_img}
                                            alt="Book Appointment"
                                        />
                                        {/* Decorative elements */}
                                        <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
                                        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl"></div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </div>
    );
};

export default Home;