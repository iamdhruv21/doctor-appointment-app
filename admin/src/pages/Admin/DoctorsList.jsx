import { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
    Users,
    Search,
    Filter,
    Plus,
    MoreHorizontal,
    Edit,
    Eye,
    Calendar,
    MapPin,
    Phone,
    Star,
    Clock,
    RefreshCw,
    Grid3X3,
    List,
    UserCheck,
    UserX,
    Stethoscope
} from 'lucide-react'

const DoctorsList = () => {
    const { doctors, changeAvailability, aToken, getAllDoctors } = useContext(AdminContext)
    const [searchTerm, setSearchTerm] = useState('')
    const [filterSpecialty, setFilterSpecialty] = useState('all')
    const [filterAvailability, setFilterAvailability] = useState('all')
    const [viewMode, setViewMode] = useState('grid')
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (aToken) {
            getAllDoctors()
        }
    }, [aToken])

    const refreshData = async () => {
        setIsLoading(true)
        await getAllDoctors()
        setIsLoading(false)
    }

    // Get unique specialties for filter
    const specialties = [...new Set(doctors?.map(doc => doc.speciality) || [])]

    // Filter doctors based on search and filters
    const filteredDoctors = doctors?.filter(doctor => {
        const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.speciality.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesSpecialty = filterSpecialty === 'all' || doctor.speciality === filterSpecialty
        const matchesAvailability = filterAvailability === 'all' ||
            (filterAvailability === 'available' && doctor.available) ||
            (filterAvailability === 'unavailable' && !doctor.available)

        return matchesSearch && matchesSpecialty && matchesAvailability
    }) || []

    const handleAvailabilityChange = async (doctorId) => {
        await changeAvailability(doctorId)
    }

    const DoctorCard = ({ doctor, index }) => (
        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group overflow-hidden">
            <CardContent className="p-0">
                {/* Doctor Image */}
                <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100/50">
                    <img
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                        src={doctor.image}
                        alt={doctor.name}
                    />
                    <div className="absolute top-3 right-3">
                        <Badge
                            className={`${doctor.available
                                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                : 'bg-red-100 text-red-700 hover:bg-red-200'
                            }`}
                        >
                            {doctor.available ? 'Available' : 'Unavailable'}
                        </Badge>
                    </div>
                    {/* Status Indicator */}
                    <div className={`absolute top-3 left-3 w-3 h-3 rounded-full ${
                        doctor.available ? 'bg-green-500' : 'bg-red-500'
                    } border-2 border-white`}></div>
                </div>

                {/* Doctor Info */}
                <div className="p-6 space-y-4">
                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">{doctor.name}</h3>
                        <Badge variant="outline" className="text-xs">
                            {doctor.speciality}
                        </Badge>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span>4.8</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>5+ years</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>9 AM - 5 PM</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>Clinic A</span>
                        </div>
                    </div>

                    {/* Availability Toggle */}
                    <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center gap-2">
                            <Switch
                                checked={doctor.available}
                                onCheckedChange={() => handleAvailabilityChange(doctor._id)}
                            />
                            <span className="text-sm font-medium">Available</span>
                        </div>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                    <MoreHorizontal className="w-4 h-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem>
                                    <Eye className="w-4 h-4 mr-2" />
                                    View Profile
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <Calendar className="w-4 h-4 mr-2" />
                                    Manage Schedule
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>
                                    <Phone className="w-4 h-4 mr-2" />
                                    Contact Info
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </CardContent>
        </Card>
    )

    const DoctorRow = ({ doctor, index }) => (
        <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-200">
            <CardContent className="p-4">
                <div className="flex items-center gap-4">
                    {/* Doctor Avatar */}
                    <div className="relative">
                        <img
                            className="w-16 h-16 rounded-full object-cover border-2 border-muted"
                            src={doctor.image}
                            alt={doctor.name}
                        />
                        <div className={`absolute -top-1 -right-1 w-4 h-4 border-2 border-background rounded-full ${
                            doctor.available ? 'bg-green-500' : 'bg-red-500'
                        }`}></div>
                    </div>

                    {/* Doctor Details */}
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-foreground">{doctor.name}</h3>
                            <Badge variant="outline" className="text-xs">
                                {doctor.speciality}
                            </Badge>
                            <Badge
                                className={`text-xs ${doctor.available
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-red-100 text-red-700'
                                }`}
                            >
                                {doctor.available ? 'Available' : 'Unavailable'}
                            </Badge>
                        </div>

                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-500" />
                                <span>4.8 (127 reviews)</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>9 AM - 5 PM</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>Main Clinic</span>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        <Switch
                            checked={doctor.available}
                            onCheckedChange={() => handleAvailabilityChange(doctor._id)}
                        />

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                    <MoreHorizontal className="w-4 h-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem>
                                    <Eye className="w-4 h-4 mr-2" />
                                    View Profile
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <Calendar className="w-4 h-4 mr-2" />
                                    Manage Schedule
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </CardContent>
        </Card>
    )

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                        <Stethoscope className="w-8 h-8 text-primary" />
                        All Doctors
                    </h1>
                    <p className="text-muted-foreground">
                        Manage your medical team and their availability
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

                    <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Add Doctor
                    </Button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100/50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                <Users className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-blue-700">{doctors?.length || 0}</p>
                                <p className="text-blue-600 text-sm">Total Doctors</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100/50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                <UserCheck className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-green-700">
                                    {doctors?.filter(d => d.available).length || 0}
                                </p>
                                <p className="text-green-600 text-sm">Available</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50 to-red-100/50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                <UserX className="w-6 h-6 text-red-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-red-700">
                                    {doctors?.filter(d => !d.available).length || 0}
                                </p>
                                <p className="text-red-600 text-sm">Unavailable</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100/50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                <Stethoscope className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-purple-700">{specialties.length}</p>
                                <p className="text-purple-600 text-sm">Specialties</p>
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
                                placeholder="Search doctors by name or specialty..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex items-center gap-3">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="gap-2">
                                        <Filter className="w-4 h-4" />
                                        Specialty
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={() => setFilterSpecialty('all')}>
                                        All Specialties
                                    </DropdownMenuItem>
                                    {specialties.map((specialty) => (
                                        <DropdownMenuItem
                                            key={specialty}
                                            onClick={() => setFilterSpecialty(specialty)}
                                        >
                                            {specialty}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="gap-2">
                                        <UserCheck className="w-4 h-4" />
                                        Status
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={() => setFilterAvailability('all')}>
                                        All Status
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setFilterAvailability('available')}>
                                        Available Only
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setFilterAvailability('unavailable')}>
                                        Unavailable Only
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* View Toggle */}
                            <div className="flex items-center border rounded-lg">
                                <Button
                                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                                    size="sm"
                                    onClick={() => setViewMode('grid')}
                                >
                                    <Grid3X3 className="w-4 h-4" />
                                </Button>
                                <Button
                                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                                    size="sm"
                                    onClick={() => setViewMode('list')}
                                >
                                    <List className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Results Info */}
            <div className="mb-6">
                <p className="text-muted-foreground">
                    Showing {filteredDoctors.length} of {doctors?.length || 0} doctors
                </p>
            </div>

            {/* Doctors List */}
            {filteredDoctors.length === 0 ? (
                <Card className="border-0 shadow-lg">
                    <CardContent className="p-12 text-center">
                        <Stethoscope className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-foreground mb-2">No doctors found</h3>
                        <p className="text-muted-foreground">Try adjusting your search criteria or filters</p>
                    </CardContent>
                </Card>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredDoctors.map((doctor, index) => (
                        <DoctorCard key={doctor._id || index} doctor={doctor} index={index} />
                    ))}
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredDoctors.map((doctor, index) => (
                        <DoctorRow key={doctor._id || index} doctor={doctor} index={index} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default DoctorsList