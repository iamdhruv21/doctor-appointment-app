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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, CheckCircle, XCircle, DollarSign } from 'lucide-react';

const DoctorAppointments = () => {
    const { dToken, appointments, getAppointments, cancelAppointment, completeAppointment } = useContext(DoctorContext);
    const { slotDateFormat, calculateAge, currency } = useContext(AppContext);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (dToken) {
            setIsLoading(true);
            getAppointments().finally(() => setIsLoading(false));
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

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-background to-muted/20 p-6">
            <Card className="border-0 shadow-lg max-w-6xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl font-bold text-foreground">
                        <Calendar className="w-6 h-6 text-primary" />
                        All Appointments
                    </CardTitle>
                    <p className="text-muted-foreground">View and manage your scheduled appointments</p>
                </CardHeader>
                <CardContent>
                    {appointments.length === 0 ? (
                        <div className="text-center py-12">
                            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-foreground mb-2">No appointments found</h3>
                            <p className="text-muted-foreground">You have no scheduled appointments.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[50px] hidden sm:table-cell">#</TableHead>
                                        <TableHead>Patient</TableHead>
                                        <TableHead className="hidden sm:table-cell">Payment</TableHead>
                                        <TableHead className="hidden sm:table-cell">Age</TableHead>
                                        <TableHead>Date & Time</TableHead>
                                        <TableHead>Fees</TableHead>
                                        <TableHead>Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {appointments.map((item, index) => (
                                        <TableRow key={index} className="hover:bg-muted/50">
                                            <TableCell className="hidden sm:table-cell">{index + 1}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={item.userData.image}
                                                        alt={item.userData.name}
                                                        className="w-8 h-8 rounded-full object-cover border-2 border-muted"
                                                    />
                                                    <span className="font-medium text-foreground">{item.userData.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="hidden sm:table-cell">
                                                <Badge
                                                    variant="outline"
                                                    className={`text-xs ${
                                                        item.payment
                                                            ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                                            : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                                                    }`}
                                                >
                                                    {item.payment ? 'Online' : 'Cash'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="hidden sm:table-cell">{calculateAge(item.userData.dob)}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4 text-muted-foreground" />
                                                    <span>{slotDateFormat(item.slotDate)}, {item.slotTime}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                                                    <span>{currency}{item.amount}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                {item.cancelled ? (
                                                    <Badge className="bg-red-100 text-red-700 hover:bg-red-200">Cancelled</Badge>
                                                ) : item.isCompleted ? (
                                                    <Badge className="bg-green-100 text-green-700 hover:bg-green-200">Completed</Badge>
                                                ) : (
                                                    <div className="flex gap-2">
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
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default DoctorAppointments;