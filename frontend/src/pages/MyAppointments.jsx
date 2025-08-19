import { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'sonner'
import { assets } from '../assets/assets'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Calendar,
    Clock,
    MapPin,
    CreditCard,
    X,
    Check,
    Filter,
    Search,
    CalendarDays,
    Stethoscope,
    CheckCircle,
    XCircle,
    ChevronRight,
    RefreshCw,
    Loader2,
    FileText
} from 'lucide-react'
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const MyAppointments = () => {
    const { backendUrl, token, currencySymbol } = useContext(AppContext)
    const navigate = useNavigate()

    const [appointments, setAppointments] = useState([])
    const [filteredAppointments, setFilteredAppointments] = useState([])
    const [payment, setPayment] = useState('')
    const [isLoading, setIsLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [selectedAppointment, setSelectedAppointment] = useState(null)

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Function to format the date eg. ( 20_01_2000 => 20 Jan 2000 )
    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split('_')
        return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    }

    // Function to get appointment status
    const getAppointmentStatus = (item) => {
        if (item.cancelled) return 'cancelled'
        if (item.isCompleted) return 'completed'
        if (item.payment) return 'confirmed'
        return 'pending'
    }

    // Function to get status badge
    const getStatusBadge = (status) => {
        const statusConfig = {
            pending: {
                color: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200',
                icon: Clock,
                text: 'Payment Pending'
            },
            confirmed: {
                color: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
                icon: CheckCircle,
                text: 'Confirmed'
            },
            completed: {
                color: 'bg-green-100 text-green-800 hover:bg-green-200',
                icon: Check,
                text: 'Completed'
            },
            cancelled: {
                color: 'bg-red-100 text-red-800 hover:bg-red-200',
                icon: XCircle,
                text: 'Cancelled'
            }
        }

        const config = statusConfig[status]
        const Icon = config.icon

        return (
            <Badge className={`${config.color} border-0`}>
                <Icon className="w-3 h-3 mr-1" />
                {config.text}
            </Badge>
        )
    }

    // Getting User Appointments Data Using API
    const getUserAppointments = async () => {
        setIsLoading(true)
        try {
            const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
            setAppointments(data.appointments.reverse())
            setFilteredAppointments(data.appointments.reverse())
        } catch (error) {
            console.log(error)
            toast.error('Failed to fetch appointments')
        } finally {
            setIsLoading(false)
        }
    }

    // Function to cancel appointment Using API
    const cancelAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { appointmentId }, { headers: { token } })

            if (data.success) {
                toast.success('Appointment cancelled successfully')
                getUserAppointments()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error('Failed to cancel appointment')
        }
    }

    // Payment functions
    const initPay = (order) => {
        const options = {
            key: import.meta.env.VITE_RAZORPAY_KEY_ID,
            amount: order.amount,
            currency: order.currency,
            name: 'Appointment Payment',
            description: "Appointment Payment",
            order_id: order.id,
            receipt: order.receipt,
            handler: async (response) => {
                try {
                    const { data } = await axios.post(backendUrl + "/api/user/verifyRazorpay", response, { headers: { token } });
                    if (data.success) {
                        toast.success('Payment successful!')
                        getUserAppointments()
                    }
                } catch (error) {
                    console.log(error)
                    toast.error('Payment verification failed')
                }
            }
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    const appointmentRazorpay = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-razorpay', { appointmentId }, { headers: { token } })
            if (data.success) {
                initPay(data.order)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error('Payment initialization failed')
        }
    }

    const appointmentStripe = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-stripe', { appointmentId }, { headers: { token } })
            if (data.success) {
                const { session_url } = data
                window.location.replace(session_url)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error('Payment initialization failed')
        }
    }

    // Filter appointments
    const filterAppointments = () => {
        let filtered = appointments

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(appointment =>
                appointment.docData.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                appointment.docData.speciality.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }

        // Filter by status
        if (statusFilter !== 'all') {
            filtered = filtered.filter(appointment =>
                getAppointmentStatus(appointment) === statusFilter
            )
        }

        setFilteredAppointments(filtered)
    }

    useEffect(() => {
        if (token) {
            getUserAppointments()
        }
    }, [token])

    useEffect(() => {
        filterAppointments()
    }, [searchTerm, statusFilter, appointments])

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pt-24">
                <div className="container-width section-padding">
                    <div className="flex items-center justify-center py-20">
                        <div className="text-center">
                            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-foreground">Loading your appointments...</h3>
                            <p className="text-muted-foreground">Please wait while we fetch your data</p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pt-24">
            <div className="container-width section-padding">

                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <CalendarDays className="w-5 h-5 text-primary" />
                        </div>
                        <h1 className="text-3xl font-bold text-foreground">My Appointments</h1>
                    </div>
                    <p className="text-muted-foreground text-lg">
                        Manage and track all your medical appointments
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-blue-100/50">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-600 text-sm font-medium">Total</p>
                                    <p className="text-2xl font-bold text-blue-700">{appointments.length}</p>
                                </div>
                                <Calendar className="w-8 h-8 text-blue-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-md bg-gradient-to-br from-yellow-50 to-yellow-100/50">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-yellow-600 text-sm font-medium">Pending</p>
                                    <p className="text-2xl font-bold text-yellow-700">
                                        {appointments.filter(apt => getAppointmentStatus(apt) === 'pending').length}
                                    </p>
                                </div>
                                <Clock className="w-8 h-8 text-yellow-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-md bg-gradient-to-br from-green-50 to-green-100/50">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-green-600 text-sm font-medium">Completed</p>
                                    <p className="text-2xl font-bold text-green-700">
                                        {appointments.filter(apt => getAppointmentStatus(apt) === 'completed').length}
                                    </p>
                                </div>
                                <CheckCircle className="w-8 h-8 text-green-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-md bg-gradient-to-br from-red-50 to-red-100/50">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-red-600 text-sm font-medium">Cancelled</p>
                                    <p className="text-2xl font-bold text-red-700">
                                        {appointments.filter(apt => getAppointmentStatus(apt) === 'cancelled').length}
                                    </p>
                                </div>
                                <XCircle className="w-8 h-8 text-red-500" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <Card className="border-0 shadow-md mb-6">
                    <CardContent className="p-6">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1">
                                <div className="relative">
                                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Search by doctor name or speciality..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </div>

                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-full sm:w-48">
                                    <Filter className="w-4 h-4 mr-2" />
                                    <SelectValue placeholder="Filter by status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Appointments</SelectItem>
                                    <SelectItem value="pending">Pending Payment</SelectItem>
                                    <SelectItem value="confirmed">Confirmed</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>
                                    <SelectItem value="cancelled">Cancelled</SelectItem>
                                </SelectContent>
                            </Select>

                            <Button
                                onClick={getUserAppointments}
                                variant="outline"
                                className="sm:w-auto"
                            >
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Refresh
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Appointments List */}
                {filteredAppointments.length === 0 ? (
                    <Card className="border-0 shadow-md">
                        <CardContent className="p-12 text-center">
                            <CalendarDays className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-foreground mb-2">
                                {appointments.length === 0 ? 'No appointments yet' : 'No matching appointments'}
                            </h3>
                            <p className="text-muted-foreground mb-6">
                                {appointments.length === 0
                                    ? 'Book your first appointment with our expert doctors'
                                    : 'Try adjusting your search or filter criteria'
                                }
                            </p>
                            {appointments.length === 0 && (
                                <Button onClick={() => navigate('/doctors')}>
                                    <Stethoscope className="w-4 h-4 mr-2" />
                                    Find Doctors
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {filteredAppointments.map((item, index) => (
                            <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-all duration-300">
                                <CardContent className="p-6">
                                    <div className="flex flex-col lg:flex-row gap-6">

                                        {/* Doctor Image */}
                                        <div className="lg:w-40 flex-shrink-0">
                                            <img
                                                className="w-full lg:w-40 h-48 lg:h-40 object-cover rounded-xl bg-muted"
                                                src={item.docData.image}
                                                alt={item.docData.name}
                                            />
                                        </div>

                                        {/* Appointment Details */}
                                        <div className="flex-1 space-y-4">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                                <div>
                                                    <h3 className="text-xl font-bold text-foreground mb-1">
                                                        {item.docData.name}
                                                    </h3>
                                                    <p className="text-muted-foreground flex items-center gap-2">
                                                        <Stethoscope className="w-4 h-4" />
                                                        {item.docData.speciality}
                                                    </p>
                                                </div>
                                                {getStatusBadge(getAppointmentStatus(item))}
                                            </div>

                                            {/* Address */}
                                            <div className="flex items-start gap-2">
                                                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                                                <div className="text-sm text-muted-foreground">
                                                    <p>{item.docData.address?.line1}</p>
                                                    <p>{item.docData.address?.line2}</p>
                                                </div>
                                            </div>

                                            {/* Date & Time */}
                                            <div className="flex flex-wrap gap-4">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4 text-primary" />
                                                    <span className="font-medium">{slotDateFormat(item.slotDate)}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="w-4 h-4 text-primary" />
                                                    <span className="font-medium">{item.slotTime}</span>
                                                </div>
                                            </div>

                                            {/* Fee */}
                                            <div className="flex items-center gap-2">
                                                <CreditCard className="w-4 h-4 text-muted-foreground" />
                                                <span className="text-sm text-muted-foreground">
                          Consultation Fee: <span className="font-semibold text-foreground">{currencySymbol}{item.docData.fees}</span>
                        </span>
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="lg:w-48 flex flex-col gap-2">

                                            {/* Payment Pending */}
                                            {!item.cancelled && !item.payment && !item.isCompleted && payment !== item._id && (
                                                <Button
                                                    onClick={() => setPayment(item._id)}
                                                    className="w-full"
                                                >
                                                    <CreditCard className="w-4 h-4 mr-2" />
                                                    Pay Now
                                                </Button>
                                            )}

                                            {/* Payment Options */}
                                            {!item.cancelled && !item.payment && !item.isCompleted && payment === item._id && (
                                                <div className="space-y-2">
                                                    <Button
                                                        onClick={() => appointmentStripe(item._id)}
                                                        variant="outline"
                                                        className="w-full"
                                                    >
                                                        <img className="h-4 mr-2" src={assets.stripe_logo} alt="Stripe" />
                                                        Stripe
                                                    </Button>
                                                    <Button
                                                        onClick={() => appointmentRazorpay(item._id)}
                                                        variant="outline"
                                                        className="w-full"
                                                    >
                                                        <img className="h-4 mr-2" src={assets.razorpay_logo} alt="Razorpay" />
                                                        Razorpay
                                                    </Button>
                                                </div>
                                            )}

                                            {/* Paid Status */}
                                            {!item.cancelled && item.payment && !item.isCompleted && (
                                                <Button disabled className="w-full bg-blue-100 text-blue-700 hover:bg-blue-100">
                                                    <CheckCircle className="w-4 h-4 mr-2" />
                                                    Paid
                                                </Button>
                                            )}

                                            {/* Completed Status */}
                                            {item.isCompleted && (
                                                <Button disabled className="w-full bg-green-100 text-green-700 hover:bg-green-100">
                                                    <Check className="w-4 h-4 mr-2" />
                                                    Completed
                                                </Button>
                                            )}

                                            {/* Cancel Button */}
                                            {!item.cancelled && !item.isCompleted && (
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
                                                            <X className="w-4 h-4 mr-2" />
                                                            Cancel
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Cancel Appointment</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                Are you sure you want to cancel your appointment with Dr. {item.docData.name}?
                                                                This action cannot be undone.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Keep Appointment</AlertDialogCancel>
                                                            <AlertDialogAction
                                                                onClick={() => cancelAppointment(item._id)}
                                                                className="bg-red-600 hover:bg-red-700"
                                                            >
                                                                Yes, Cancel
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            )}

                                            {/* Cancelled Status */}
                                            {item.cancelled && !item.isCompleted && (
                                                <Button disabled className="w-full bg-red-100 text-red-700 hover:bg-red-100">
                                                    <XCircle className="w-4 h-4 mr-2" />
                                                    Cancelled
                                                </Button>
                                            )}

                                            {/* View Details */}
                                            <Button
                                                variant="ghost"
                                                className="w-full text-muted-foreground"
                                                onClick={() => navigate(`/appointment/${item.docData._id}`)}
                                            >
                                                <FileText className="w-4 h-4 mr-2" />
                                                View Details
                                                <ChevronRight className="w-4 h-4 ml-auto" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default MyAppointments