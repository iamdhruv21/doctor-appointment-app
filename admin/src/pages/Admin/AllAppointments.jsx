import { useEffect, useState } from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Calendar,
    Search,
    Filter,
    MoreHorizontal,
    Eye,
    XCircle,
    CheckCircle,
    Clock,
    RefreshCw,
    Download,
    User,
    Stethoscope,
    DollarSign,
    CalendarDays,
    AlertCircle,
    Phone,
    Mail,
    MapPin,
} from 'lucide-react'

const AllAppointments = () => {
    const { aToken, appointments, cancelAppointment, getAllAppointments } = useContext(AdminContext)
    const { slotDateFormat, calculateAge, currency } = useContext(AppContext)

    const [searchTerm, setSearchTerm] = useState('')
    const [filterStatus, setFilterStatus] = useState('all')
    const [isLoading, setIsLoading] = useState(false)
    const [selectedAppointment, setSelectedAppointment] = useState(null)
    const [showCancelDialog, setShowCancelDialog] = useState(false)
    const [appointmentToCancel, setAppointmentToCancel] = useState(null)

    useEffect(() => {
        if (aToken) {
            getAllAppointments()
        }
    }, [aToken])

    const refreshData = async () => {
        setIsLoading(true)
        await getAllAppointments()
        setIsLoading(false)
    }

    const getStatusBadge = (appointment) => {
        if (appointment.cancelled) {
            return <Badge className="bg-red-100 text-red-700 hover:bg-red-200">Cancelled</Badge>
        }
        if (appointment.isCompleted) {
            return <Badge className="bg-green-100 text-green-700 hover:bg-green-200">Completed</Badge>
        }
        if (appointment.payment) {
            return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">Confirmed</Badge>
        }
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200">Pending</Badge>
    }

    const getStatusIcon = (appointment) => {
        if (appointment.cancelled) return <XCircle className="w-4 h-4 text-red-500" />
        if (appointment.isCompleted) return <CheckCircle className="w-4 h-4 text-green-500" />
        return <Clock className="w-4 h-4 text-yellow-500" />
    }

    // Filter appointments
    const filteredAppointments = appointments?.filter(appointment => {
        const matchesSearch =
            appointment.userData?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            appointment.docData?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            appointment.docData?.speciality?.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesStatus =
            filterStatus === 'all' ||
            (filterStatus === 'pending' && !appointment.cancelled && !appointment.isCompleted) ||
            (filterStatus === 'completed' && appointment.isCompleted) ||
            (filterStatus === 'cancelled' && appointment.cancelled)

        return matchesSearch && matchesStatus
    }) || []

    const handleCancelAppointment = async (appointmentId) => {
        await cancelAppointment(appointmentId)
        setShowCancelDialog(false)
        setAppointmentToCancel(null)
    }

    // Statistics
    const stats = {
        total: appointments?.length || 0,
        pending: appointments?.filter(a => !a.cancelled && !a.isCompleted).length || 0,
        completed: appointments?.filter(a => a.isCompleted).length || 0,
        cancelled: appointments?.filter(a => a.cancelled).length || 0
    }

    const AppointmentDetailsModal = ({ appointment, onClose }) => (
        <Dialog open={!!appointment} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        Appointment Details
                    </DialogTitle>
                </DialogHeader>

                {appointment && (
                    <div className="space-y-6">
                        {/* Status */}
                        <div className="flex items-center justify-between">
                            {getStatusBadge(appointment)}
                            <span className="text-sm text-muted-foreground">
                                #{appointments.indexOf(appointment) + 1}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Patient Info */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        Patient Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={appointment.userData?.image}
                                            alt={appointment.userData?.name}
                                            className="w-12 h-12 rounded-full object-cover border-2 border-muted"
                                        />
                                        <div>
                                            <h4 className="font-medium">{appointment.userData?.name}</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Age: {calculateAge(appointment.userData?.dob)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-muted-foreground" />
                                            <span>{appointment.userData?.phone || 'Not provided'}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Mail className="w-4 h-4 text-muted-foreground" />
                                            <span>{appointment.userData?.email || 'Not provided'}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Doctor Info */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm flex items-center gap-2">
                                        <Stethoscope className="w-4 h-4" />
                                        Doctor Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={appointment.docData?.image}
                                            alt={appointment.docData?.name}
                                            className="w-12 h-12 rounded-full object-cover border-2 border-muted"
                                        />
                                        <div>
                                            <h4 className="font-medium">{appointment.docData?.name}</h4>
                                            <p className="text-sm text-muted-foreground">
                                                {appointment.docData?.speciality}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-muted-foreground" />
                                            <span>{appointment.docData?.address || 'Main Clinic'}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <DollarSign className="w-4 h-4 text-muted-foreground" />
                                            <span>{currency}{appointment.amount}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Appointment Details */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm flex items-center gap-2">
                                    <CalendarDays className="w-4 h-4" />
                                    Appointment Details
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground">Date</p>
                                    <p className="font-medium">{slotDateFormat(appointment.slotDate)}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Time</p>
                                    <p className="font-medium">{appointment.slotTime}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Payment Status</p>
                                    <p className="font-medium">{appointment.payment ? 'Paid' : 'Pending'}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Booking Date</p>
                                    <p className="font-medium">{new Date(appointment.date).toLocaleDateString()}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    )

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                        <Calendar className="w-8 h-8 text-primary" />
                        All Appointments
                    </h1>
                    <p className="text-muted-foreground">
                        Manage and track all patient appointments
                    </p>
                </div>

                <div className="flex items-center gap-3 mt-4 sm:mt-0">
                    <Button
                        onClick={refreshData}
                        variant="outline"
                        disabled={isLoading}
                        className="gap-2"
                    >
                        <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                        Refresh
                    </Button>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="gap-2">
                                <Download className="w-4 h-4" />
                                Export
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem>Export as PDF</DropdownMenuItem>
                            <DropdownMenuItem>Export as CSV</DropdownMenuItem>
                            <DropdownMenuItem>Export as Excel</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100/50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                <Calendar className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-blue-700">{stats.total}</p>
                                <p className="text-blue-600 text-sm">Total Appointments</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-yellow-50 to-yellow-100/50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                                <Clock className="w-6 h-6 text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-yellow-700">{stats.pending}</p>
                                <p className="text-yellow-600 text-sm">Pending</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100/50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-green-700">{stats.completed}</p>
                                <p className="text-green-600 text-sm">Completed</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50 to-red-100/50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                <XCircle className="w-6 h-6 text-red-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-red-700">{stats.cancelled}</p>
                                <p className="text-red-600 text-sm">Cancelled</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters and Search */}
            <Card className="border-0 shadow-lg mb-6">
                <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by patient name, doctor, or specialty..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>

                        {/* Status Filter */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="gap-2">
                                    <Filter className="w-4 h-4" />
                                    Status
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem onClick={() => setFilterStatus('all')}>
                                    All Status
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setFilterStatus('pending')}>
                                    Pending
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setFilterStatus('completed')}>
                                    Completed
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setFilterStatus('cancelled')}>
                                    Cancelled
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </CardContent>
            </Card>

            {/* Results Info */}
            <div className="mb-6">
                <p className="text-muted-foreground">
                    Showing {filteredAppointments.length} of {appointments?.length || 0} appointments
                </p>
            </div>

            {/* Appointments Table */}
            <Card className="border-0 shadow-lg">
                <CardContent className="p-0">
                    {filteredAppointments.length === 0 ? (
                        <div className="text-center py-12">
                            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-foreground mb-2">No appointments found</h3>
                            <p className="text-muted-foreground">Try adjusting your search criteria or filters</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Patient</TableHead>
                                    <TableHead>Doctor</TableHead>
                                    <TableHead>Specialty</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Time</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredAppointments.map((appointment, index) => (
                                    <TableRow key={appointment._id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>{appointment.userData?.name}</TableCell>
                                        <TableCell>{appointment.docData?.name}</TableCell>
                                        <TableCell>{appointment.docData?.speciality}</TableCell>
                                        <TableCell>{slotDateFormat(appointment.slotDate)}</TableCell>
                                        <TableCell>{appointment.slotTime}</TableCell>
                                        <TableCell>{currency}{appointment.amount}</TableCell>
                                        <TableCell>{getStatusBadge(appointment)}</TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="sm">
                                                        <MoreHorizontal className="w-4 h-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    <DropdownMenuItem
                                                        onClick={() => setSelectedAppointment(appointment)}
                                                    >
                                                        <Eye className="w-4 h-4 mr-2" />
                                                        View Details
                                                    </DropdownMenuItem>
                                                    {!appointment.cancelled && !appointment.isCompleted && (
                                                        <DropdownMenuItem
                                                            className="text-red-600"
                                                            onClick={() => {
                                                                setAppointmentToCancel(appointment)
                                                                setShowCancelDialog(true)
                                                            }}
                                                        >
                                                            <XCircle className="w-4 h-4 mr-2" />
                                                            Cancel Appointment
                                                        </DropdownMenuItem>
                                                    )}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>

            {/* Appointment Details Modal */}
            <AppointmentDetailsModal
                appointment={selectedAppointment}
                onClose={() => setSelectedAppointment(null)}
            />

            {/* Cancel Confirmation Dialog */}
            <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-red-500" />
                            Cancel Appointment
                        </DialogTitle>
                        <DialogDescription>
                            Are you sure you want to cancel this appointment? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>

                    {appointmentToCancel && (
                        <Card>
                            <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                    <img
                                        src={appointmentToCancel.userData?.image}
                                        alt={appointmentToCancel.userData?.name}
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                    <div>
                                        <p className="font-medium">{appointmentToCancel.userData?.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {slotDateFormat(appointmentToCancel.slotDate)} at {appointmentToCancel.slotTime}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Dr. {appointmentToCancel.docData?.name}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
                            Keep Appointment
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={() => handleCancelAppointment(appointmentToCancel._id)}
                        >
                            Cancel Appointment
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default AllAppointments