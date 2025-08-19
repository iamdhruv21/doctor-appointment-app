import { useContext, useState } from 'react';
import { toast } from 'sonner';
import axios from 'axios';
import { AdminContext } from '../../context/AdminContext';
import { AppContext } from '../../context/AppContext';
import { assets } from '@/assets/assets.js';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Stethoscope, RefreshCw } from 'lucide-react';

const AddDoctor = () => {
    const [docImg, setDocImg] = useState(null);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [experience, setExperience] = useState('1 Year');
    const [fees, setFees] = useState('');
    const [about, setAbout] = useState('');
    const [speciality, setSpeciality] = useState('General physician');
    const [degree, setDegree] = useState('');
    const [address1, setAddress1] = useState('');
    const [address2, setAddress2] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { backendUrl } = useContext(AppContext);
    const { aToken } = useContext(AdminContext);

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);

        try {
            if (!docImg) {
                toast.error('Please upload a doctor image');
                setIsSubmitting(false);
                return;
            }

            const formData = new FormData();
            formData.append('image', docImg);
            formData.append('name', name);
            formData.append('email', email);
            formData.append('password', password);
            formData.append('experience', experience);
            formData.append('fees', Number(fees));
            formData.append('about', about);
            formData.append('speciality', speciality);
            formData.append('degree', degree);
            formData.append('address', JSON.stringify({ line1: address1, line2: address2 }));

            const { data } = await axios.post(`${backendUrl}/api/admin/add-doctor`, formData, {
                headers: { aToken },
            });

            if (data.success) {
                toast.success(data.message);
                setDocImg(null);
                setName('');
                setEmail('');
                setPassword('');
                setExperience('1 Year');
                setFees('');
                setAbout('');
                setSpeciality('General physician');
                setDegree('');
                setAddress1('');
                setAddress2('');
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-background to-muted/20 p-6">
            <Card className="border-0 shadow-lg max-w-6xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl font-bold text-foreground">
                        <Stethoscope className="w-6 h-6 text-primary" />
                        Add New Doctor
                    </CardTitle>
                    <p className="text-muted-foreground">Fill in the details to register a new doctor in the system.</p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={onSubmitHandler} className="space-y-6">
                        {/* Image Upload */}
                        <div className="space-y-2">
                            <Label htmlFor="doc-img" className="text-sm font-medium text-foreground">
                                Doctor Profile Picture
                            </Label>
                            <div className="flex items-center gap-4">
                                <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100/50">
                                    <img
                                        className="w-full h-full object-cover"
                                        src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
                                        alt="Doctor preview"
                                    />
                                </div>
                                <div>
                                    <Button
                                        variant="outline"
                                        className="flex items-center gap-2"
                                        onClick={() => document.getElementById('doc-img').click()}
                                    >
                                        <Upload className="w-4 h-4" />
                                        Upload Image
                                    </Button>
                                    <Input
                                        id="doc-img"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setDocImg(e.target.files[0])}
                                        className="hidden"
                                    />
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Upload a clear, professional image (max 5MB)
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Form Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="Dr. John Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="doctor@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password">Password</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="********"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="experience">Experience</Label>
                                    <Select value={experience} onValueChange={setExperience}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select experience" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {['1 Year', '2 Years', '3 Years', '4 Years', '5 Years', '6 Years', '8 Years', '9 Years', '10 Years'].map((exp) => (
                                                <SelectItem key={exp} value={exp}>{exp}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="fees">Consultation Fees (₹)</Label>
                                    <Input
                                        id="fees"
                                        type="number"
                                        placeholder="500"
                                        value={fees}
                                        onChange={(e) => setFees(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="speciality">Speciality</Label>
                                    <Select value={speciality} onValueChange={setSpeciality}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select speciality" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {[
                                                'General physician',
                                                'Gynecologist',
                                                'Dermatologist',
                                                'Pediatricians',
                                                'Neurologist',
                                                'Gastroenterologist',
                                            ].map((spec) => (
                                                <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="degree">Degree</Label>
                                    <Input
                                        id="degree"
                                        type="text"
                                        placeholder="MBBS, MD"
                                        value={degree}
                                        onChange={(e) => setDegree(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="address1">Address Line 1</Label>
                                    <Input
                                        id="address1"
                                        type="text"
                                        placeholder="123 Clinic Street"
                                        value={address1}
                                        onChange={(e) => setAddress1(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="address2">Address Line 2</Label>
                                    <Input
                                        id="address2"
                                        type="text"
                                        placeholder="City, State"
                                        value={address2}
                                        onChange={(e) => setAddress2(e.target.value)}
                                        required
                                    />
                                </div>
                        </div>

                        {/* About Section */}
                        <div className="space-y-2">
                            <Label htmlFor="about">About Doctor</Label>
                            <Textarea
                                id="about"
                                placeholder="Write a brief description about the doctor..."
                                value={about}
                                onChange={(e) => setAbout(e.target.value)}
                                rows={5}
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full flex items-center gap-2"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                        Adding...
                                    </>
                                ) : (
                                    <>
                                        <Stethoscope className="w-4 h-4" />
                                        Add Doctor
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default AddDoctor;