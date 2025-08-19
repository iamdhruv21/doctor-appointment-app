import { useContext } from 'react';
import { DoctorContext } from '../context/DoctorContext';
import { AdminContext } from '../context/AdminContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogOut, Stethoscope } from 'lucide-react';

const Navbar = () => {
    const { dToken, setDToken } = useContext(DoctorContext);
    const { aToken, setAToken } = useContext(AdminContext);
    const navigate = useNavigate();

    const logout = () => {
        navigate('/');
        if (dToken) {
            setDToken('');
            localStorage.removeItem('dToken');
            toast.success('Doctor logged out successfully');
        } else if (aToken) {
            setAToken('');
            localStorage.removeItem('aToken');
            toast.success('Admin logged out successfully');
        }
    };

    return (
        <div className="flex justify-between items-center px-4 sm:px-8 py-4 border-b bg-background shadow-sm">
            <div className="flex items-center gap-3">
                <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => navigate('/')}
                >
                    <Stethoscope className="w-6 h-6 text-primary" />
                    <span className="text-xl font-bold text-foreground">Healthcare Admin</span>
                </div>
                <Badge
                    variant="outline"
                    className="text-xs font-medium border-primary text-primary"
                >
                    {aToken ? 'Admin' : 'Doctor'}
                </Badge>
            </div>
            <Button
                onClick={logout}
                className="bg-primary hover:bg-primary/90 text-white rounded-full flex items-center gap-2 px-6 py-2"
            >
                <LogOut className="w-4 h-4" />
                Logout
            </Button>
        </div>
    );
};

export default Navbar;