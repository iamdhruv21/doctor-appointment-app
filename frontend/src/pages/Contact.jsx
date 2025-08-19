import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
    Users,
    Heart,
    MapPin,
    Phone,
    Mail,
    Briefcase,
    Clock,
    Star,
    Building,
} from 'lucide-react'
import { toast } from "sonner"

const assets = {
    contact_image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=600&fit=crop"
}

const Contact = () => {
    const handleExploreJobs = () => {
        toast.success("Redirecting to careers page...")
    }

    const contactInfo = [
        {
            icon: MapPin,
            title: "Visit Us",
            details: ["54709 Willms Station", "Suite 350, Washington, USA"]
        },
        {
            icon: Phone,
            title: "Call Us",
            details: ["(415) 555-0132", "Mon-Fri 9AM-6PM EST"]
        },
        {
            icon: Mail,
            title: "Email Us",
            details: ["greatstackdev@gmail.com", "We'll respond within 24 hours"]
        }
    ]

    const officeHours = [
        { day: "Monday - Friday", time: "9:00 AM - 6:00 PM" },
        { day: "Saturday", time: "10:00 AM - 4:00 PM" },
        { day: "Sunday", time: "Closed" }
    ]

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="container-width section-padding">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-2 hover:text-white">
                        Get In Touch
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                        Contact <span className="text-primary">Us</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                        Have questions? We&#39;d love to hear from you. Send us a message and we&#39;ll respond as soon as possible.
                    </p>
                </div>

                {/* Main Contact Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    <div className="relative">
                        <img
                            className="w-full h-full object-cover rounded-2xl shadow-2xl"
                            src={assets.contact_image}
                            alt="Contact Prescripto"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            <h3 className="text-2xl font-bold mb-2">Ready to Get Started?</h3>
                            <p className="text-white/90">Book your appointment today!</p>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold text-foreground mb-6">
                                Let&#39;s Start a Conversation
                            </h2>
                            <p className="text-muted-foreground mb-8 leading-relaxed">
                                We&#39;re here to help you with any questions about our platform, services,
                                or how to get the most out of your healthcare experience with Prescripto.
                            </p>
                        </div>

                        {/* Contact Information Cards */}
                        <div className="space-y-4">
                            {contactInfo.map((info, index) => (
                                <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-all duration-300">
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                                <info.icon className="w-6 h-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                                                {info.details.map((detail, idx) => (
                                                    <p key={idx} className={`text-muted-foreground ${idx === 0 ? 'font-medium text-foreground' : 'text-sm'}`}>
                                                        {detail}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Office Hours & Careers Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Office Hours */}
                    <Card className="border-0 shadow-lg">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl">
                                <Clock className="w-5 h-5 text-primary" />
                                Office Hours
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {officeHours.map((schedule, index) => (
                                <div key={index} className="flex justify-between items-center py-2">
                                    <span className="font-medium text-foreground">{schedule.day}</span>
                                    <span className="text-muted-foreground">{schedule.time}</span>
                                </div>
                            ))}
                            <Separator className="my-4" />
                            <div className="text-sm text-muted-foreground">
                                <p className="flex items-center gap-2">
                                    <Star className="w-4 h-4 text-yellow-500" />
                                    Emergency support available 24/7
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Careers */}
                    <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/5 to-primary/10">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl">
                                <Briefcase className="w-5 h-5 text-primary" />
                                Careers at Prescripto
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-foreground mb-2">Join Our Team</h3>
                                <p className="text-muted-foreground mb-4">
                                    Learn more about our teams and job openings. We&#39;re always looking for passionate
                                    individuals to help us transform healthcare.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Building className="w-4 h-4" />
                                    <span>Remote-friendly workplace</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Heart className="w-4 h-4" />
                                    <span>Comprehensive benefits package</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Users className="w-4 h-4" />
                                    <span>Collaborative team environment</span>
                                </div>
                            </div>

                            <Button
                                onClick={handleExploreJobs}
                                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full py-6"
                                size="lg"
                            >
                                <Briefcase className="w-5 h-5 mr-2" />
                                Explore Job Opportunities
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default Contact