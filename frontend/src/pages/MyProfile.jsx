import { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'sonner'
// import { assets } from '../assets/assets'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Edit3,
    Save,
    Camera,
    X,
    UserCircle,
    Contact
} from 'lucide-react'

const MyProfile = () => {
    const [isEdit, setIsEdit] = useState(false)
    const [image, setImage] = useState(false)

    const { token, backendUrl, userData, setUserData, loadUserProfileData } = useContext(AppContext)

    // Function to update user profile data using API
    const updateUserProfileData = async () => {
        try {
            const formData = new FormData();

            formData.append('name', userData.name)
            formData.append('phone', userData.phone)
            formData.append('address', JSON.stringify(userData.address))
            formData.append('gender', userData.gender)
            formData.append('dob', userData.dob)

            image && formData.append('image', image)

            const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { headers: { token } })

            if (data.success) {
                toast.success(data.message)
                await loadUserProfileData()
                setIsEdit(false)
                setImage(false)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const handleCancel = () => {
        setIsEdit(false)
        setImage(false)
        loadUserProfileData() // Reset any unsaved changes
    }

    return userData ? (
        <div className="min-h-screen pt-24 pb-12">
            <div className="container-width section-padding">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                            My Profile
                        </h1>
                        <p className="text-muted-foreground">
                            Manage your personal information and preferences
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Profile Picture Card */}
                        <div className="lg:col-span-1">
                            <Card className="border-0 shadow-lg">
                                <CardContent className="p-8 text-center">
                                    <div className="relative mx-auto w-32 h-32 mb-6">
                                        {isEdit ? (
                                            <label htmlFor='image' className="cursor-pointer group">
                                                <div className="relative">
                                                    <Avatar className="w-32 h-32">
                                                        <AvatarImage
                                                            src={image ? URL.createObjectURL(image) : userData.image}
                                                            className={isEdit ? "opacity-75" : ""}
                                                        />
                                                        <AvatarFallback className="text-2xl">
                                                            {userData.name?.charAt(0)}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <Camera className="w-8 h-8 text-white" />
                                                    </div>
                                                </div>
                                                <input
                                                    onChange={(e) => setImage(e.target.files[0])}
                                                    type="file"
                                                    id="image"
                                                    hidden
                                                    accept="image/*"
                                                />
                                            </label>
                                        ) : (
                                            <Avatar className="w-32 h-32">
                                                <AvatarImage src={userData.image} />
                                                <AvatarFallback className="text-2xl">
                                                    {userData.name?.charAt(0)}
                                                </AvatarFallback>
                                            </Avatar>
                                        )}
                                    </div>

                                    {isEdit ? (
                                        <div className="space-y-2">
                                            <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                                            <Input
                                                id="name"
                                                type="text"
                                                value={userData.name || ''}
                                                onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                                                className="text-center font-semibold"
                                                placeholder="Enter your name"
                                            />
                                        </div>
                                    ) : (
                                        <div>
                                            <h2 className="text-2xl font-bold text-foreground mb-2">
                                                {userData.name}
                                            </h2>
                                            <Badge variant="secondary" className="mb-4">
                                                Patient
                                            </Badge>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="mt-6 space-y-3">
                                        {isEdit ? (
                                            <div className="flex gap-2">
                                                <Button
                                                    onClick={updateUserProfileData}
                                                    className="flex-1 bg-primary hover:bg-primary/90"
                                                    size="sm"
                                                >
                                                    <Save className="w-4 h-4 mr-2" />
                                                    Save Changes
                                                </Button>
                                                <Button
                                                    onClick={handleCancel}
                                                    variant="outline"
                                                    size="sm"
                                                >
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        ) : (
                                            <Button
                                                onClick={() => setIsEdit(true)}
                                                variant="outline"
                                                className="w-full hover:bg-primary hover:text-primary-foreground"
                                                size="sm"
                                            >
                                                <Edit3 className="w-4 h-4 mr-2" />
                                                Edit Profile
                                            </Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Contact Information Card */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader className="pb-4">
                                    <CardTitle className="flex items-center gap-2 text-xl">
                                        <Contact className="w-5 h-5 text-primary" />
                                        Contact Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {/* Email */}
                                    <div className="space-y-2">
                                        <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                            <Mail className="w-4 h-4" />
                                            Email Address
                                        </Label>
                                        <div className="p-3 bg-muted/30 rounded-lg">
                                            <p className="text-foreground font-medium">{userData.email}</p>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="space-y-2">
                                        <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                            <Phone className="w-4 h-4" />
                                            Phone Number
                                        </Label>
                                        {isEdit ? (
                                            <Input
                                                type="tel"
                                                value={userData.phone || ''}
                                                onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                                                placeholder="Enter phone number"
                                            />
                                        ) : (
                                            <div className="p-3 bg-muted/30 rounded-lg">
                                                <p className="text-foreground font-medium">
                                                    {userData.phone || 'Not provided'}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Address */}
                                    <div className="space-y-2">
                                        <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                            <MapPin className="w-4 h-4" />
                                            Address
                                        </Label>
                                        {isEdit ? (
                                            <div className="space-y-3">
                                                <Input
                                                    type="text"
                                                    value={userData.address?.line1 || ''}
                                                    onChange={(e) => setUserData(prev => ({
                                                        ...prev,
                                                        address: { ...prev.address, line1: e.target.value }
                                                    }))}
                                                    placeholder="Address Line 1"
                                                />
                                                <Input
                                                    type="text"
                                                    value={userData.address?.line2 || ''}
                                                    onChange={(e) => setUserData(prev => ({
                                                        ...prev,
                                                        address: { ...prev.address, line2: e.target.value }
                                                    }))}
                                                    placeholder="Address Line 2"
                                                />
                                            </div>
                                        ) : (
                                            <div className="p-3 bg-muted/30 rounded-lg">
                                                <p className="text-foreground font-medium">
                                                    {userData.address?.line1 && userData.address?.line2
                                                        ? `${userData.address.line1}, ${userData.address.line2}`
                                                        : userData.address?.line1 || userData.address?.line2 || 'Not provided'
                                                    }
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Personal Information Card */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader className="pb-4">
                                    <CardTitle className="flex items-center gap-2 text-xl">
                                        <UserCircle className="w-5 h-5 text-primary" />
                                        Personal Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Gender */}
                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                                <User className="w-4 h-4" />
                                                Gender
                                            </Label>
                                            {isEdit ? (
                                                <Select
                                                    value={userData.gender || 'Not Selected'}
                                                    onValueChange={(value) => setUserData(prev => ({ ...prev, gender: value }))}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select gender" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="Not Selected">Not Selected</SelectItem>
                                                        <SelectItem value="Male">Male</SelectItem>
                                                        <SelectItem value="Female">Female</SelectItem>
                                                        <SelectItem value="Other">Other</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            ) : (
                                                <div className="p-3 bg-muted/30 rounded-lg">
                                                    <p className="text-foreground font-medium">
                                                        {userData.gender || 'Not specified'}
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Date of Birth */}
                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                                <Calendar className="w-4 h-4" />
                                                Date of Birth
                                            </Label>
                                            {isEdit ? (
                                                <Input
                                                    type="date"
                                                    value={userData.dob || ''}
                                                    onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))}
                                                />
                                            ) : (
                                                <div className="p-3 bg-muted/30 rounded-lg">
                                                    <p className="text-foreground font-medium">
                                                        {userData.dob ? new Date(userData.dob).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric'
                                                        }) : 'Not provided'}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ) : null
}

export default MyProfile