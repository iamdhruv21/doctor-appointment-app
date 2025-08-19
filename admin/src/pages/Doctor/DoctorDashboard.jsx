import { useContext, useEffect, useState } from 'react';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';
import { toast } from 'sonner';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Calendar,
    CheckCircle,
    DollarSign,
    Users,
    XCircle,
} from 'lucide-react';

const DoctorDashboard = () => {
    const { dToken, dashData, getDashData, cancelAppointment, completeAppointment } = useContext(DoctorContext);
    const { slotDateFormat, currency } = useContext(AppContext);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (dToken) {
            setIsLoading(true);
            getDashData().finally(() => setIsLoading(false));
        }
    }, [dToken]);

    const handleCancelAppointment = async (appointmentId) => {
        try {
            await cancelAppointment(appointmentId);
            toast.success('Appointment cancelled successfully');
        } catch (error) {
            toast.error(error.message || 'Failed to cancel appointment');
        }
    };

    const handleCompleteAppointment = async (appointmentId) => {
        try {
            await completeAppointment(appointmentId);
            toast.success('Appointment marked as completed');
        } catch (error) {
            toast.error(error.message || 'Failed to complete appointment');
        }
    };

    return dashData && (
        <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                        <Users className="w-8 h-8 text-primary" />
                        Doctor Dashboard
                    </h1>
                    <p className="text-muted-foreground">Overview of your appointments and earnings</p>
                </div>
                <Button
                    onClick={() => {
                        setIsLoading(true);
                        getDashData().finally(() => setIsLoading(false));
                    }}
                    variant="outline"
                    className="gap-2"
                    disabled={isLoading}
                >
                    <svg
                        className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        <path d="M21 12a9 9 0 01-9 9" />
                    </svg>
                    Refresh
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-blue-50 to-blue-100/50">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <p className="text-blue-600 text-sm font-medium">Total Earnings</p>
                                <p className="text-3xl font-bold text-blue-700">{currency} {dashData.earnings.toLocaleString()}</p>
                            </div>
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                                <DollarSign className="w-8 h-8 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-green-50 to-green-100/50">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <p className="text-green-600 text-sm font-medium">Total Appointments</p>
                                <p className="text-3xl font-bold text-green-700">{dashData.appointments}</p>
                            </div>
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                                <Calendar className="w-8 h-8 text-green-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-purple-50 to-purple-100/50">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <p className="text-purple-600 text-sm font-medium">Total Patients</p>
                                <p className="text-3xl font-bold text-purple-700">{dashData.patients}</p>
                            </div>
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                                <Users className="w-8 h-8 text-purple-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Latest Bookings */}
            <Card className="border-0 shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        Latest Bookings
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    {dashData.latestAppointments?.length === 0 ? (
                        <div className="text-center py-12">
                            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-foreground mb-2">No appointments found</h3>
                            <p className="text-muted-foreground">You have no recent bookings.</p>
                        </div>
                    ) : (
                        <div className="divide-y">
                            {dashData.latestAppointments.slice(0, 5).map((item, index) => (
                                <div key={index} className="p-6 hover:bg-muted/50 transition-colors group">
                                    <div className="flex items-center gap-4">
                                        {/* Patient Avatar */}
                                        <div className="relative">
                                            <img
                                                className="w-12 h-12 rounded-full object-cover border-2 border-muted"
                                                src={item.userData.image}
                                                alt={item.userData.name}
                                            />
                                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full"></div>
                                        </div>

                                        {/* Appointment Details */}
                                        <div className="flex-1 space-y-1">
                                            <div className="flex items-center gap-2">
                                                <h4 className="font-semibold text-foreground">{item.userData.name}</h4>
                                                {item.cancelled ? (
                                                    <Badge className="bg-red-100 text-red-700 hover:bg-red-200">Cancelled</Badge>
                                                ) : item.isCompleted ? (
                                                    <Badge className="bg-green-100 text-green-700 hover:bg-green-200">Completed</Badge>
                                                ) : (
                                                    <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200">Pending</Badge>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>{slotDateFormat(item.slotDate)}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Users className="w-4 h-4" />
                                                    <span>Patient</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        {!item.cancelled && !item.isCompleted && (
                                            <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    onClick={() => handleCancelAppointment(item._id)}
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                                    onClick={() => handleCompleteAppointment(item._id)}
                                                >
                                                    <CheckCircle className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default DoctorDashboard;