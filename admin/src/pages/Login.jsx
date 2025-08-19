import axios from 'axios';
import { useContext, useState } from 'react';
import { DoctorContext } from '../context/DoctorContext';
import { AdminContext } from '../context/AdminContext';
import { toast } from 'sonner';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, Mail, Stethoscope, User } from 'lucide-react';

const Login = () => {
    const [state, setState] = useState('Admin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const { setDToken } = useContext(DoctorContext);
    const { setAToken } = useContext(AdminContext);

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);

        try {
            const endpoint = state === 'Admin' ? '/api/admin/login' : '/api/doctor/login';
            const { data } = await axios.post(`${backendUrl}${endpoint}`, { email, password });

            if (data.success) {
                const tokenKey = state === 'Admin' ? 'aToken' : 'dToken';
                const setToken = state === 'Admin' ? setAToken : setDToken;

                setToken(data.token);
                localStorage.setItem(tokenKey, data.token);
                toast.success(`${state} login successful`);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message || 'An error occurred during login');
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 flex items-center justify-center p-6">
            <Card className="border-0 shadow-lg w-full max-w-md">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl font-bold text-foreground">
                        {state === 'Admin' ? <User className="w-6 h-6 text-primary" /> : <Stethoscope className="w-6 h-6 text-primary" />}
                        {state} Login
                    </CardTitle>
                    <CardDescription>
                        Sign in to your {state.toLowerCase()} account to manage the healthcare system.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs value={state} onValueChange={setState} className="mb-6">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="Admin">Admin</TabsTrigger>
                            <TabsTrigger value="Doctor">Doctor</TabsTrigger>
                        </TabsList>
                    </Tabs>

                    <form onSubmit={onSubmitHandler} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="email@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="pl-10"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="********"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="pl-10"
                                    required
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-2 flex items-center justify-center gap-2"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Logging in...
                                </>
                            ) : (
                                <>
                                    <Lock className="w-4 h-4" />
                                    Login
                                </>
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default Login;