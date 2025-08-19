import { useContext, useEffect, useState } from 'react';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';
import { toast } from 'sonner';
import axios from 'axios';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, Edit, Save } from 'lucide-react';

const DoctorProfile = () => {
    const { dToken, profileData, setProfileData, getProfileData } = useContext(DoctorContext);
    const { currency, backendUrl } = useContext(AppContext);
    const [isEdit, setIsEdit] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const updateProfile = async () => {
        setIsSubmitting(true);
        try {
            const updateData = {
                address: profileData.address,
                fees: profileData.fees,
                about: profileData.about,
                available: profileData.available,
            };

            const { data } = await axios.post(`${backendUrl}/api/doctor/update-profile`, updateData, {
                headers: { dToken },
            });

            if (data.success) {
                toast.success(data.message);
                setIsEdit(false);
                getProfileData();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message || 'Failed to update profile');
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        if (dToken) {
            getProfileData();
        }
    }, [dToken]);

    return profileData && (
        <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-6">
            <Card className="border-0 shadow-lg max-w-4xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl font-bold text-foreground">
                        <Stethoscope className="w-6 h-6 text-primary" />
                        Doctor Profile
                    </CardTitle>
                    <p className="text-muted-foreground">View and manage your professional details</p>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                        {/* Profile Image */}
                        <div className="flex-shrink-0">
                            <div className="relative w-full sm:w-64 h-64 rounded-lg overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100/50">
                                <img
                                    className="w-full h-full object-cover"
                                    src={profileData.image}
                                    alt={profileData.name}
                                />
                                <Badge
                                    className={`absolute top-3 right-3 ${
                                        profileData.available
                                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                                    }`}
                                >
                                    {profileData.available ? 'Available' : 'Unavailable'}
                                </Badge>
                            </div>
                        </div>

                        {/* Profile Details */}
                        <div className="flex-1 space-y-6">
                            {/* Doctor Info */}
                            <div>
                                <h3 className="text-2xl font-semibold text-foreground">{profileData.name}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <Badge variant="outline" className="text-sm">
                                        {profileData.degree} - {profileData.speciality}
                                    </Badge>
                                    <Badge className="bg-primary/10 text-primary">{profileData.experience}</Badge>
                                </div>
                            </div>

                            {/* About */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium text-foreground">About</Label>
                                {isEdit ? (
                                    <Textarea
                                        value={profileData.about}
                                        onChange={(e) => setProfileData((prev) => ({ ...prev, about: e.target.value }))}
                                        rows={6}
                                        placeholder="Write about yourself..."
                                        className="w-full"
                                    />
                                ) : (
                                    <p className="text-sm text-muted-foreground max-w-[700px]">{profileData.about}</p>
                                )}
                            </div>

                            {/* Appointment Fee */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium text-foreground">Appointment Fee</Label>
                                {isEdit ? (
                                    <Input
                                        type="number"
                                        value={profileData.fees}
                                        onChange={(e) => setProfileData((prev) => ({ ...prev, fees: e.target.value }))}
                                        placeholder="500"
                                        className="w-32"
                                    />
                                ) : (
                                    <p className="text-sm text-foreground">
                                        {currency} {profileData.fees}
                                    </p>
                                )}
                            </div>

                            {/* Address */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium text-foreground">Address</Label>
                                {isEdit ? (
                                    <div className="space-y-2">
                                        <Input
                                            type="text"
                                            value={profileData.address.line1}
                                            onChange={(e) =>
                                                setProfileData((prev) => ({
                                                    ...prev,
                                                    address: { ...prev.address, line1: e.target.value },
                                                }))
                                            }
                                            placeholder="Address Line 1"
                                        />
                                        <Input
                                            type="text"
                                            value={profileData.address.line2}
                                            onChange={(e) =>
                                                setProfileData((prev) => ({
                                                    ...prev,
                                                    address: { ...prev.address, line2: e.target.value },
                                                }))
                                            }
                                            placeholder="Address Line 2"
                                        />
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        {profileData.address.line1}
                                        <br />
                                        {profileData.address.line2}
                                    </p>
                                )}
                            </div>

                            {/* Availability */}
                            <div className="flex items-center gap-2">
                                <Switch
                                    checked={profileData.available}
                                    onCheckedChange={() =>
                                        isEdit &&
                                        setProfileData((prev) => ({ ...prev, available: !prev.available }))
                                    }
                                    disabled={!isEdit}
                                />
                                <Label className="text-sm font-medium text-foreground">Available</Label>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-3">
                                {isEdit ? (
                                    <Button
                                        onClick={updateProfile}
                                        className="bg-primary hover:bg-primary/90 text-white rounded-full flex items-center gap-2"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <svg
                                                    className="animate-spin h-5 w-5 mr-2"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                >
                                                    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    <path d="M21 12a9 9 0 01-9 9" />
                                                </svg>
                                                Saving...
                                            </>
                                        ) : (
                                            <>
                                                <Save className="w-4 h-4" />
                                                Save
                                            </>
                                        )}
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={() => setIsEdit(true)}
                                        variant="outline"
                                        className="border-primary text-primary hover:bg-primary hover:text-white rounded-full flex items-center gap-2"
                                    >
                                        <Edit className="w-4 h-4" />
                                        Edit
                                    </Button>
                                )}
                                {isEdit && (
                                    <Button
                                        onClick={() => setIsEdit(false)}
                                        variant="outline"
                                        className="border-gray-300 text-foreground hover:bg-gray-100 rounded-full"
                                    >
                                        Cancel
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default DoctorProfile;