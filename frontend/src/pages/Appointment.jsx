import { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import axios from 'axios'
import { toast } from 'sonner'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
    Calendar,
    Clock,
    MapPin,
    Phone,
    Star,
    Users,
    Award,
    Shield,
    Info,
    Check,
    Stethoscope,
    GraduationCap,
    Heart,
    ArrowLeft,
    CalendarDays,
    Timer,
    CreditCard,
    Loader2
} from 'lucide-react'

const Appointment = () => {
    const { docId } = useParams()
    const { doctors, currencySymbol, backendUrl, token, getDoctosData } = useContext(AppContext)
    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
    const fullDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    const [docInfo, setDocInfo] = useState(false)
    const [docSlots, setDocSlots] = useState([])
    const [slotIndex, setSlotIndex] = useState(0)
    const [slotTime, setSlotTime] = useState('')
    const [isBooking, setIsBooking] = useState(false)

    const navigate = useNavigate()

    const fetchDocInfo = async () => {
        const docInfo = doctors.find((doc) => doc._id === docId)
        setDocInfo(docInfo)
    }

    const getAvailableSolts = async () => {
        setDocSlots([])

        // getting current date
        let today = new Date()

        for (let i = 0; i < 7; i++) {
            // getting date with index
            let currentDate = new Date(today)
            currentDate.setDate(today.getDate() + i)

            // setting end time of the date with index
            let endTime = new Date()
            endTime.setDate(today.getDate() + i)
            endTime.setHours(21, 0, 0, 0)

            // setting hours
            if (today.getDate() === currentDate.getDate()) {
                currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
            } else {
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }

            let timeSlots = [];

            while (currentDate < endTime) {
                let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                let day = currentDate.getDate()
                let month = currentDate.getMonth() + 1
                let year = currentDate.getFullYear()

                const slotDate = day + "_" + month + "_" + year
                const slotTime = formattedTime

                const isSlotAvailable = !(docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime))

                if (isSlotAvailable) {
                    // Add slot to array
                    timeSlots.push({
                        datetime: new Date(currentDate),
                        time: formattedTime
                    })
                }

                // Increment current time by 30 minutes
                currentDate.setMinutes(currentDate.getMinutes() + 30);
            }

            setDocSlots(prev => ([...prev, timeSlots]))
        }
    }

    const bookAppointment = async () => {
        if (!token) {
            toast.warning('Please login to book appointment')
            return navigate('/login')
        }

        if (!slotTime) {
            toast.warning('Please select a time slot')
            return
        }

        setIsBooking(true)

        const date = docSlots[slotIndex][0].datetime

        let day = date.getDate()
        let month = date.getMonth() + 1
        let year = date.getFullYear()

        const slotDate = day + "_" + month + "_" + year

        try {
            const { data } = await axios.post(backendUrl + '/api/user/book-appointment', { docId, slotDate, slotTime }, { headers: { token } })
            if (data.success) {
                toast.success('Appointment booked successfully! 🎉')
                getDoctosData()
                navigate('/my-appointments')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error('Failed to book appointment. Please try again.')
        } finally {
            setIsBooking(false)
        }
    }

    useEffect(() => {
        if (doctors.length > 0) {
            fetchDocInfo()
        }
    }, [doctors, docId])

    useEffect(() => {
        if (docInfo) {
            getAvailableSolts()
        }
    }, [docInfo])

    const getSelectedDate = () => {
        if (docSlots.length && docSlots[slotIndex] && docSlots[slotIndex][0]) {
            const date = docSlots[slotIndex][0].datetime
            return `${fullDaysOfWeek[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}`
        }
        return ''
    }

    return docInfo ? (
        <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pt-24">
            <div className="container-width section-padding">

                {/* Back Button */}
                <Button
                    variant="ghost"
                    onClick={() => navigate(-1)}
                    className="mb-6 hover:bg-muted/50 p-3 rounded-full"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Doctors
                </Button>

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Doctor Profile Section */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Doctor Info Card */}
                        <Card className="overflow-hidden border-0 shadow-xl bg-gradient-to-br from-card to-card/80">
                            <div className="relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row gap-6 p-8">

                                        {/* Doctor Image */}
                                        <div className="relative group">
                                            <div className="w-full md:w-64 h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5">
                                                <img
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    src={docInfo.image}
                                                    alt={docInfo.name}
                                                />
                                            </div>
                                            <div className="absolute -bottom-3 -right-3 bg-white rounded-full p-2 shadow-lg">
                                                <Shield className="w-6 h-6 text-green-500" />
                                            </div>
                                        </div>

                                        {/* Doctor Details */}
                                        <div className="flex-1 space-y-6">

                                            {/* Name and Status */}
                                            <div className="space-y-3">
                                                <div className="flex items-start gap-3">
                                                    <h1 className="text-3xl font-bold text-foreground leading-tight">
                                                        {docInfo.name}
                                                    </h1>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <img className="w-6 h-6" src={assets.verified_icon} alt="Verified" />
                                                        <Badge className={`${docInfo.available ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500 hover:bg-gray-600'} text-white`}>
                                                            {docInfo.available ? 'Available' : 'Busy'}
                                                        </Badge>
                                                    </div>
                                                </div>

                                                {/* Qualifications */}
                                                <div className="flex flex-wrap gap-3">
                                                    <Badge variant="secondary" className="px-3 py-1 bg-primary/10 text-primary">
                                                        <GraduationCap className="w-4 h-4 mr-2" />
                                                        {docInfo.degree}
                                                    </Badge>
                                                    <Badge variant="secondary" className="px-3 py-1 bg-accent/50 text-accent-foreground">
                                                        <Stethoscope className="w-4 h-4 mr-2" />
                                                        {docInfo.speciality}
                                                    </Badge>
                                                    <Badge variant="outline" className="px-3 py-1">
                                                        <Award className="w-4 h-4 mr-2" />
                                                        {docInfo.experience}
                                                    </Badge>
                                                </div>

                                                {/* Stats */}
                                                <div className="flex flex-wrap gap-6">
                                                    <div className="flex items-center gap-2">
                                                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                                        <span className="font-semibold">4.9</span>
                                                        <span className="text-muted-foreground">(127 reviews)</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Users className="w-5 h-5 text-primary" />
                                                        <span className="font-semibold">500+</span>
                                                        <span className="text-muted-foreground">patients</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* About Section */}
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-2">
                                                    <Info className="w-5 h-5 text-primary" />
                                                    <h3 className="font-semibold text-foreground">About Doctor</h3>
                                                </div>
                                                <p className="text-muted-foreground leading-relaxed">
                                                    {docInfo.about}
                                                </p>
                                            </div>

                                            {/* Appointment Fee */}
                                            <div className="p-4 bg-primary/5 rounded-xl border border-primary/20">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <CreditCard className="w-5 h-5 text-primary" />
                                                        <span className="font-medium text-foreground">Consultation Fee</span>
                                                    </div>
                                                    <div className="text-2xl font-bold text-primary">
                                                        {currencySymbol}{docInfo.fees}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </div>
                        </Card>

                        {/* Booking Section */}
                        <Card className="border-0 shadow-xl">
                            <CardHeader className="pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                        <CalendarDays className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-foreground">Book Appointment</h2>
                                        <p className="text-muted-foreground">Select your preferred date and time</p>
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-8">

                                {/* Date Selection */}
                                <div className="space-y-4">
                                    <h3 className="font-semibold text-lg flex items-center gap-2">
                                        <Calendar className="w-5 h-5 text-primary" />
                                        Available Days
                                    </h3>

                                    <div className="flex gap-3 overflow-x-auto pb-2">
                                        {docSlots.length && docSlots.map((item, index) => (
                                            <Card
                                                key={index}
                                                onClick={() => setSlotIndex(index)}
                                                className={`min-w-[80px] cursor-pointer transition-all duration-300 hover:shadow-md ${
                                                    slotIndex === index
                                                        ? 'bg-primary text-primary-foreground shadow-lg scale-105 border-primary'
                                                        : 'hover:border-primary/50 hover:bg-muted/30'
                                                }`}
                                            >
                                                <CardContent className="p-4 text-center">
                                                    <div className="text-xs font-medium opacity-80 mb-1">
                                                        {item[0] && daysOfWeek[item[0].datetime.getDay()]}
                                                    </div>
                                                    <div className="text-xl font-bold">
                                                        {item[0] && item[0].datetime.getDate()}
                                                    </div>
                                                    <div className="text-xs opacity-80">
                                                        {item[0] && monthNames[item[0].datetime.getMonth()]}
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                <Separator />

                                {/* Time Selection */}
                                <div className="space-y-4">
                                    <h3 className="font-semibold text-lg flex items-center gap-2">
                                        <Timer className="w-5 h-5 text-primary" />
                                        Available Time Slots
                                        {getSelectedDate() && (
                                            <span className="text-sm font-normal text-muted-foreground">
                        - {getSelectedDate()}
                      </span>
                                        )}
                                    </h3>

                                    {docSlots.length && docSlots[slotIndex].length > 0 ? (
                                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                                            {docSlots[slotIndex].map((item, index) => (
                                                <Button
                                                    key={index}
                                                    variant={item.time === slotTime ? "default" : "outline"}
                                                    onClick={() => setSlotTime(item.time)}
                                                    className={`h-12 text-sm transition-all duration-300 ${
                                                        item.time === slotTime
                                                            ? 'bg-primary hover:bg-primary/90 shadow-lg scale-105'
                                                            : 'hover:border-primary/50 hover:bg-primary/10'
                                                    }`}
                                                >
                                                    <Clock className="w-4 h-4 mr-2" />
                                                    {item.time.toLowerCase()}
                                                </Button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8 text-muted-foreground">
                                            <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                            <p>No slots available for this day</p>
                                            <p className="text-sm">Please select another date</p>
                                        </div>
                                    )}
                                </div>

                                <Separator />

                                {/* Booking Summary */}
                                {slotTime && (
                                    <div className="p-6 bg-muted/50 rounded-xl space-y-4">
                                        <h3 className="font-semibold text-lg">Appointment Summary</h3>
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">Doctor</span>
                                                <span className="font-medium">{docInfo.name}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">Date</span>
                                                <span className="font-medium">{getSelectedDate()}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">Time</span>
                                                <span className="font-medium">{slotTime}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">Consultation Fee</span>
                                                <span className="font-bold text-lg text-primary">{currencySymbol}{docInfo.fees}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Book Button */}
                                <Button
                                    onClick={bookAppointment}
                                    disabled={!slotTime || isBooking}
                                    className="w-full h-14 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                                >
                                    {isBooking ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                            Booking Appointment...
                                        </>
                                    ) : (
                                        <>
                                            <Check className="w-5 h-5 mr-2" />
                                            Book Appointment
                                        </>
                                    )}
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">

                        {/* Contact Information */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <h3 className="font-semibold text-lg flex items-center gap-2">
                                    <Phone className="w-5 h-5 text-primary" />
                                    Contact Information
                                </h3>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                        <Phone className="w-4 h-4 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Phone</p>
                                        <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                        <MapPin className="w-4 h-4 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Address</p>
                                        <p className="text-sm text-muted-foreground">Medical Center, Floor 3</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Office Hours */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <h3 className="font-semibold text-lg flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-primary" />
                                    Office Hours
                                </h3>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex justify-between">
                                    <span>Monday - Friday</span>
                                    <span className="font-medium">10:00 AM - 9:00 PM</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Saturday</span>
                                    <span className="font-medium">10:00 AM - 6:00 PM</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Sunday</span>
                                    <span className="text-muted-foreground">Closed</span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Health Tips */}
                        <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/5 to-accent/5">
                            <CardHeader>
                                <h3 className="font-semibold text-lg flex items-center gap-2">
                                    <Heart className="w-5 h-5 text-primary" />
                                    Health Tips
                                </h3>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    Remember to bring your medical history and current medications to your appointment.
                                    Arrive 15 minutes early for check-in.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Related Doctors */}
                <div className="mt-16">
                    <RelatedDoctors speciality={docInfo.speciality} docId={docId} />
                </div>
            </div>
        </div>
    ) : null
}

export default Appointment