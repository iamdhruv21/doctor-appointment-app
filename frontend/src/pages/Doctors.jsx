import { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import {
  Search,
  Filter,
  MapPin,
  Star,
  Users,
  Calendar,
  Clock,
  Phone,
  Award,
  ChevronDown,
  X,
  SlidersHorizontal
} from 'lucide-react';
// import { specialityData } from '../assets/assets';

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  // Mock data for additional doctor info (you can replace with real data)
  const getDoctorExtras = (doctorId) => ({
    rating: (4.2 + Math.random() * 0.8).toFixed(1),
    reviews: Math.floor(Math.random() * 500) + 100,
    experience: Math.floor(Math.random() * 20) + 5,
    location: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][Math.floor(Math.random() * 5)],
    nextAvailable: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    consultationFee: Math.floor(Math.random() * 200) + 100
  });

  const specialities = [
    'General physician',
    'Gynecologist',
    'Dermatologist',
    'Pediatricians',
    'Neurologist',
    'Gastroenterologist'
  ];

  const applyFilters = () => {
    let filtered = doctors;

    // Filter by speciality
    if (speciality) {
      filtered = filtered.filter(doc => doc.speciality === speciality);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(doc =>
          doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doc.speciality.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by location
    if (selectedLocation !== 'all') {
      filtered = filtered.filter(doc => {
        const extras = getDoctorExtras(doc._id);
        return extras.location === selectedLocation;
      });
    }

    // Filter by rating
    if (selectedRating !== 'all') {
      filtered = filtered.filter(doc => {
        const extras = getDoctorExtras(doc._id);
        return parseFloat(extras.rating) >= parseFloat(selectedRating);
      });
    }

    // Sort results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'rating':
          return parseFloat(getDoctorExtras(b._id).rating) - parseFloat(getDoctorExtras(a._id).rating);
        case 'experience':
          return getDoctorExtras(b._id).experience - getDoctorExtras(a._id).experience;
        case 'fee':
          return getDoctorExtras(a._id).consultationFee - getDoctorExtras(b._id).consultationFee;
        default:
          return 0;
      }
    });

    setFilterDoc(filtered);
  };

  useEffect(() => {
    applyFilters();
  }, [doctors, speciality, searchTerm, sortBy, selectedLocation, selectedRating]);

  const clearFilters = () => {
    setSearchTerm('');
    setSortBy('name');
    setSelectedLocation('all');
    setSelectedRating('all');
    navigate('/doctors');
  };

  const FilterSection = ({ isMobile = false }) => (
      <div className={`space-y-6 ${isMobile ? 'p-6' : ''}`}>
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
              placeholder="Search doctors or specialities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background"
          />
        </div>

        {/* Sort */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Sort By</label>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="experience">Most Experienced</SelectItem>
              <SelectItem value="fee">Lowest Fee</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Specialities */}
        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">Specialities</label>
          <div className="space-y-2">
            <Button
                variant={!speciality ? "default" : "outline"}
                onClick={() => navigate('/doctors')}
                className="w-full justify-start h-auto p-3 font-normal"
            >
              All Specialities
            </Button>
            {specialities.map((spec) => (
                <Button
                    key={spec}
                    variant={speciality === spec ? "default" : "outline"}
                    onClick={() =>
                        speciality === spec
                            ? navigate('/doctors')
                            : navigate(`/doctors/${spec}`)
                    }
                    className="w-full justify-start h-auto p-3 font-normal"
                >
                  {spec}
                </Button>
            ))}
          </div>
        </div>

        {/* Location Filter */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Location</label>
          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger className="bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="New York">New York</SelectItem>
              <SelectItem value="Los Angeles">Los Angeles</SelectItem>
              <SelectItem value="Chicago">Chicago</SelectItem>
              <SelectItem value="Houston">Houston</SelectItem>
              <SelectItem value="Phoenix">Phoenix</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Rating Filter */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Minimum Rating</label>
          <Select value={selectedRating} onValueChange={setSelectedRating}>
            <SelectTrigger className="bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Rating</SelectItem>
              <SelectItem value="4.5">4.5+ Stars</SelectItem>
              <SelectItem value="4.0">4.0+ Stars</SelectItem>
              <SelectItem value="3.5">3.5+ Stars</SelectItem>
              <SelectItem value="3.0">3.0+ Stars</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Clear Filters */}
        <Button
            variant="outline"
            onClick={clearFilters}
            className="w-full"
        >
          <X className="w-4 h-4 mr-2" />
          Clear All Filters
        </Button>
      </div>
  );

  return (
      <div className="min-h-screen bg-background pt-24">
        <div className="container-width section-padding">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {speciality ? `${speciality} Specialists` : 'Find Your Doctor'}
                </h1>
                <p className="text-muted-foreground text-lg">
                  {speciality
                      ? `Browse our certified ${speciality.toLowerCase()} specialists`
                      : 'Browse through our extensive list of qualified healthcare professionals'
                  }
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="outline" className="px-3 py-1">
                  <Users className="w-4 h-4 mr-1" />
                  {filterDoc.length} Doctor{filterDoc.length !== 1 ? 's' : ''} Found
                </Badge>
              </div>
            </div>

            {/* Active Filters */}
            {(speciality || searchTerm || selectedLocation !== 'all' || selectedRating !== 'all') && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {speciality && (
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        {speciality}
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate('/doctors')}
                            className="ml-1 h-4 w-4 p-0 hover:bg-transparent"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                  )}
                  {searchTerm && (
                      <Badge className="bg-secondary">
                        Search: {searchTerm}
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSearchTerm('')}
                            className="ml-1 h-4 w-4 p-0 hover:bg-transparent"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                  )}
                  {selectedLocation !== 'all' && (
                      <Badge className="bg-secondary">
                        Location: {selectedLocation}
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedLocation('all')}
                            className="ml-1 h-4 w-4 p-0 hover:bg-transparent"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                  )}
                  {selectedRating !== 'all' && (
                      <Badge className="bg-secondary">
                        Rating: {selectedRating}+ Stars
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedRating('all')}
                            className="ml-1 h-4 w-4 p-0 hover:bg-transparent"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                  )}
                </div>
            )}
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <Card className="sticky top-28">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold">Filter & Sort</h3>
                  </div>
                </CardHeader>
                <CardContent>
                  <FilterSection />
                </CardContent>
              </Card>
            </div>

            {/* Mobile Filter Button */}
            <div className="lg:hidden">
              <Sheet open={showMobileFilters} onOpenChange={setShowMobileFilters}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="w-full mb-6">
                    <Filter className="w-4 h-4 mr-2" />
                    Filters & Sort
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full sm:w-80">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Filter & Sort</h3>
                    <SheetClose asChild>
                      <Button variant="ghost" size="sm">
                        <X className="h-4 w-4" />
                      </Button>
                    </SheetClose>
                  </div>
                  <FilterSection isMobile />
                </SheetContent>
              </Sheet>
            </div>

            {/* Doctors Grid */}
            <div className="flex-1">
              {filterDoc.length === 0 ? (
                  <Card className="text-center py-16">
                    <CardContent>
                      <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Users className="w-12 h-12 text-muted-foreground" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">No Doctors Found</h3>
                      <p className="text-muted-foreground mb-6">
                        Try adjusting your filters or search terms to find more results.
                      </p>
                      <Button onClick={clearFilters} variant="outline">
                        Clear Filters
                      </Button>
                    </CardContent>
                  </Card>
              ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filterDoc.map((doctor, index) => {
                      const extras = getDoctorExtras(doctor._id);
                      return (
                          <Card
                              key={index}
                              onClick={() => {
                                navigate(`/appointment/${doctor._id}`);
                                window.scrollTo(0, 0);
                              }}
                              className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md"
                          >
                            <CardHeader className="p-0 relative">
                              <img
                                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                                  src={doctor.image}
                                  alt={doctor.name}
                              />
                              <div className="absolute top-4 right-4">
                                <Badge
                                    className={`${doctor.available
                                        ? 'bg-green-500 hover:bg-green-600 text-white'
                                        : 'bg-gray-500 hover:bg-gray-600 text-white'
                                    } shadow-lg`}
                                >
                                  <div className={`w-2 h-2 rounded-full mr-2 ${
                                      doctor.available ? 'bg-white' : 'bg-gray-300'
                                  }`} />
                                  {doctor.available ? 'Available' : 'Busy'}
                                </Badge>
                              </div>
                              <div className="absolute top-4 left-4">
                                <Badge className="bg-white/90 text-foreground">
                                  <Award className="w-3 h-3 mr-1" />
                                  {extras.experience}+ years
                                </Badge>
                              </div>
                            </CardHeader>

                            <CardContent className="p-6">
                              <div className="mb-3">
                                <h3 className="font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                                  Dr. {doctor.name}
                                </h3>
                                <p className="text-muted-foreground text-sm mb-2">{doctor.speciality}</p>

                                <div className="flex items-center gap-1 mb-2">
                                  <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${
                                                i < Math.floor(extras.rating)
                                                    ? 'text-yellow-400 fill-yellow-400'
                                                    : 'text-gray-300'
                                            }`}
                                        />
                                    ))}
                                  </div>
                                  <span className="text-sm font-medium text-foreground ml-1">
                              {extras.rating}
                            </span>
                                  <span className="text-sm text-muted-foreground">
                              ({extras.reviews} reviews)
                            </span>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                                  <MapPin className="w-4 h-4" />
                                  <span>{extras.location}</span>
                                </div>
                              </div>

                              <div className="space-y-2 mb-4">
                                <div className="flex items-center justify-between text-sm">
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <Clock className="w-4 h-4" />
                                    <span>Next available:</span>
                                  </div>
                                  <span className="font-medium text-foreground">{extras.nextAvailable}</span>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <Phone className="w-4 h-4" />
                                    <span>Consultation fee:</span>
                                  </div>
                                  <span className="font-medium text-primary">${extras.consultationFee}</span>
                                </div>
                              </div>

                              <Button
                                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full group-hover:scale-105 transition-transform"
                              >
                                <Calendar className="w-4 h-4 mr-2" />
                                Book Appointment
                              </Button>
                            </CardContent>
                          </Card>
                      );
                    })}
                  </div>
              )}
            </div>
          </div>
        </div>
      </div>
  );
};

export default Doctors;