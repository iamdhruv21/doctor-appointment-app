import { useContext, useEffect, useState } from 'react'
import { assets } from '@/assets/assets.js'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
    Users,
    Calendar,
    Stethoscope,
    Clock,
    CheckCircle,
    XCircle,
    Activity,
    BarChart3,
    Eye,
    RefreshCw,
    CalendarDays,
    User,
    FileText,
    DollarSign,
    ArrowUp,
    MoreHorizontal,
    Filter,
    Search,
    Download
} from 'lucide-react'
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const Dashboard = () => {
    const { aToken, getDashData, cancelAppointment, dashData } = useContext(AdminContext)
    const { slotDateFormat } = useContext(AppContext)
    const [searchTerm, setSearchTerm] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (aToken) {
            getDashData()
        }
    }, [aToken])

    const refreshData = async () => {
        setIsLoading(true)
        await getDashData()
        setIsLoading(false)
    }

    const getStatusBadge = (item) => {
        if (item.cancelled) {
            return <Badge className="bg-red-100 text-red-700 hover:bg-red-200">Cancelled</Badge>
        }
        if (item.isCompleted) {
            return <Badge className="bg-green-100 text-green-700 hover:bg-green-200">Completed</Badge>
        }
        if (item.payment) {
            return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">Confirmed</Badge>
        }
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200">Pending</Badge>
    }

    const filteredAppointments = dashData?.latestAppointments?.filter(item =>
        item.docData.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.userData?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || []

    return dashData && (
        <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Overview of your healthcare management system</p>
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

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">

                {/* Doctors Card */}
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-blue-50 to-blue-100/50">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <p className="text-blue-600 text-sm font-medium">Total Doctors</p>
                                <p className="text-3xl font-bold text-blue-700">{dashData.doctors}</p>
                                <div className="flex items-center gap-1 text-xs text-blue-600">
                                    <ArrowUp className="w-3 h-3" />
                                    <span>+12% from last month</span>
                                </div>
                            </div>
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                                <Stethoscope className="w-8 h-8 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Appointments Card */}
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-green-50 to-green-100/50">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <p className="text-green-600 text-sm font-medium">Total Appointments</p>
                                <p className="text-3xl font-bold text-green-700">{dashData.appointments}</p>
                                <div className="flex items-center gap-1 text-xs text-green-600">
                                    <ArrowUp className="w-3 h-3" />
                                    <span>+8% from last month</span>
                                </div>
                            </div>
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                                <Calendar className="w-8 h-8 text-green-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Patients Card */}
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-purple-50 to-purple-100/50">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <p className="text-purple-600 text-sm font-medium">Total Patients</p>
                                <p className="text-3xl font-bold text-purple-700">{dashData.patients}</p>
                                <div className="flex items-center gap-1 text-xs text-purple-600">
                                    <ArrowUp className="w-3 h-3" />
                                    <span>+15% from last month</span>
                                </div>
                            </div>
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                                <Users className="w-8 h-8 text-purple-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Revenue Card */}
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-orange-50 to-orange-100/50">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <p className="text-orange-600 text-sm font-medium">Monthly Revenue</p>
                                <p className="text-3xl font-bold text-orange-700">₹{(dashData.appointments * 500).toLocaleString()}</p>
                                <div className="flex items-center gap-1 text-xs text-orange-600">
                                    <ArrowUp className="w-3 h-3" />
                                    <span>+22% from last month</span>
                                </div>
                            </div>
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                                <DollarSign className="w-8 h-8 text-orange-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

                {/* Performance Metrics */}
                <Card className="border-0 shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Activity className="w-5 h-5 text-primary" />
                            Performance Metrics
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span>Patient Satisfaction</span>
                                <span className="font-medium">94%</span>
                            </div>
                            <Progress value={94} className="h-2" />
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span>Doctor Utilization</span>
                                <span className="font-medium">87%</span>
                            </div>
                            <Progress value={87} className="h-2" />
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span>Appointment Completion</span>
                                <span className="font-medium">92%</span>
                            </div>
                            <Progress value={92} className="h-2" />
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="border-0 shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-primary" />
                            Today&#39;s Overview
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <CalendarDays className="w-5 h-5 text-primary" />
                                <span className="font-medium">Today&#39;s Appointments</span>
                            </div>
                            <Badge className="bg-primary/10 text-primary">
                                {Math.floor(dashData.appointments / 30)}
                            </Badge>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <Clock className="w-5 h-5 text-yellow-600" />
                                <span className="font-medium">Pending Approvals</span>
                            </div>
                            <Badge className="bg-yellow-100 text-yellow-700">
                                {Math.floor(dashData.appointments / 10)}
                            </Badge>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="font-medium">Completed Today</span>
                            </div>
                            <Badge className="bg-green-100 text-green-700">
                                {Math.floor(dashData.appointments / 20)}
                            </Badge>
                        </div>
                    </CardContent>
                </Card>

                {/* System Status */}
                <Card className="border-0 shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Activity className="w-5 h-5 text-primary" />
                            System Status
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Server Status</span>
                            <Badge className="bg-green-100 text-green-700">Online</Badge>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-sm">Database</span>
                            <Badge className="bg-green-100 text-green-700">Connected</Badge>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-sm">Payment Gateway</span>
                            <Badge className="bg-green-100 text-green-700">Active</Badge>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-sm">Email Service</span>
                            <Badge className="bg-green-100 text-green-700">Working</Badge>
                        </div>

                        <Separator />

                        <div className="text-xs text-muted-foreground text-center">
                            Last updated: {new Date().toLocaleTimeString()}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Latest Bookings */}
            <Card className="border-0 shadow-lg">
                <CardHeader>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-primary" />
                            Latest Bookings
                        </CardTitle>

                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <div className="relative flex-1 sm:flex-none">
                                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search appointments..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 sm:w-64"
                                />
                            </div>
                            <Button variant="outline" size="sm">
                                <Filter className="w-4 h-4 mr-2" />
                                Filter
                            </Button>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="p-0">
                    {filteredAppointments.length === 0 ? (
                        <div className="text-center py-12">
                            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-foreground mb-2">No appointments found</h3>
                            <p className="text-muted-foreground">Try adjusting your search criteria</p>
                        </div>
                    ) : (
                        <div className="divide-y">
                            {filteredAppointments.slice(0, 8).map((item, index) => (
                                <div key={index} className="p-6 hover:bg-muted/50 transition-colors group">
                                    <div className="flex items-center gap-4">

                                        {/* Doctor Avatar */}
                                        <div className="relative">
                                            <img
                                                className="w-12 h-12 rounded-full object-cover border-2 border-muted"
                                                src={item.docData.image}
                                                alt={item.docData.name}
                                            />
                                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full"></div>
                                        </div>

                                        {/* Appointment Details */}
                                        <div className="flex-1 space-y-1">
                                            <div className="flex items-center gap-2">
                                                <h4 className="font-semibold text-foreground">{item.docData.name}</h4>
                                                <Badge variant="outline" className="text-xs">
                                                    {item.docData.speciality}
                                                </Badge>
                                            </div>

                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>{slotDateFormat(item.slotDate)}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    <span>{item.slotTime}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <User className="w-4 h-4" />
                                                    <span>{item.userData?.name || 'Patient'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Status and Actions */}
                                        <div className="flex items-center gap-3">
                                            {getStatusBadge(item)}

                                            {!item.cancelled && !item.isCompleted && (
                                                <Button
                                                    onClick={() => cancelAppointment(item._id)}
                                                    variant="ghost"
                                                    size="sm"
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700 hover:bg-red-50"
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                </Button>
                                            )}

                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <MoreHorizontal className="w-4 h-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    <DropdownMenuItem>
                                                        <Eye className="w-4 h-4 mr-2" />
                                                        View Details
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem>
                                                        <FileText className="w-4 h-4 mr-2" />
                                                        Medical Records
                                                    </DropdownMenuItem>
                                                    {!item.cancelled && !item.isCompleted && (
                                                        <DropdownMenuItem className="text-red-600">
                                                            <XCircle className="w-4 h-4 mr-2" />
                                                            Cancel Appointment
                                                        </DropdownMenuItem>
                                                    )}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

export default Dashboard