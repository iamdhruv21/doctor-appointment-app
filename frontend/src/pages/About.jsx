import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Target,
    Zap,
    Users,
    Heart,
    Clock,
    Shield,
    CheckCircle,
    Globe,
    Award
} from 'lucide-react'

// Mock assets for demo
const assets = {
    about_image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=600&fit=crop",
}

const About = () => {
    const stats = [
        { icon: Users, label: "Happy Patients", value: "50K+" },
        { icon: Shield, label: "Expert Doctors", value: "100+" },
        { icon: Clock, label: "Years Experience", value: "10+" },
        { icon: Award, label: "Awards Won", value: "25+" }
    ]

    const features = [
        {
            icon: Zap,
            title: "EFFICIENCY",
            description: "Streamlined appointment scheduling that fits into your busy lifestyle."
        },
        {
            icon: Users,
            title: "CONVENIENCE",
            description: "Access to a network of trusted healthcare professionals in your area."
        },
        {
            icon: Heart,
            title: "PERSONALIZATION",
            description: "Tailored recommendations and reminders to help you stay on top of your health."
        }
    ]

    const values = [
        {
            icon: Target,
            title: "Our Mission",
            description: "To make quality healthcare accessible and convenient for everyone, anywhere, anytime."
        },
        {
            icon: Globe,
            title: "Our Vision",
            description: "Creating a seamless healthcare experience that bridges the gap between patients and providers."
        },
        {
            icon: Heart,
            title: "Our Values",
            description: "Compassion, innovation, and excellence drive everything we do in healthcare technology."
        }
    ]

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="container-width section-padding">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-2 hover:text-white">
                        About Prescripto
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                        About <span className="text-primary">Us</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                        Your trusted partner in managing healthcare needs conveniently and efficiently
                    </p>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
                    {stats.map((stat, index) => (
                        <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <CardContent className="p-6">
                                <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                                    <stat.icon className="w-6 h-6 text-primary" />
                                </div>
                                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                                <div className="text-sm text-muted-foreground">{stat.label}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Main Content Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    <div className="relative">
                        <img
                            className="w-full h-full object-cover rounded-2xl shadow-2xl"
                            src={assets.about_image}
                            alt="About Prescripto"
                        />
                        <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                            <div className="text-center">
                                <div className="text-2xl font-bold">10+</div>
                                <div className="text-sm opacity-90">Years Serving</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center space-y-6">
                        <div>
                            <h2 className="text-3xl font-bold text-foreground mb-4">
                                Welcome to Prescripto
                            </h2>
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                                Welcome to Prescripto, your trusted partner in managing your healthcare needs
                                conveniently and efficiently. At Prescripto, we understand the challenges
                                individuals face when it comes to scheduling doctor appointments and managing
                                their health records.
                            </p>
                        </div>

                        <div>
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                                Prescripto is committed to excellence in healthcare technology. We continuously
                                strive to enhance our platform, integrating the latest advancements to improve
                                user experience and deliver superior service. Whether you&#39;re booking your first
                                appointment or managing ongoing care, Prescripto is here to support you every
                                step of the way.
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span className="text-foreground font-medium">Trusted by 50,000+ patients worldwide</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span className="text-foreground font-medium">24/7 customer support available</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span className="text-foreground font-medium">HIPAA compliant and secure platform</span>
                        </div>
                    </div>
                </div>

                {/* Mission, Vision, Values */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Our Foundation
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            The core principles that guide our mission to transform healthcare
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                <CardContent className="p-8">
                                    <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                                        <value.icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-4">{value.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Why Choose Us Section */}
                <div>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Why <span className="text-primary">Choose Us</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Discover what makes Prescripto the preferred choice for healthcare management
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-0 rounded-xl overflow-hidden shadow-lg">
                        {features.map((feature, index) => (
                            <Card key={index} className="group relative border-0 rounded-none hover:bg-primary hover:text-primary-foreground transition-all duration-500 cursor-pointer">
                                <CardContent className="p-8 md:p-12 text-center h-full flex flex-col justify-center">
                                    <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 group-hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                                        <feature.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-white transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-muted-foreground group-hover:text-white/90 transition-colors leading-relaxed">
                                        {feature.description}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About;