import axios from 'axios';
import { useContext, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { toast } from 'sonner';
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    CheckCircle,
    XCircle,
    CreditCard,
    ArrowRight,
    AlertTriangle,
    RefreshCw,
    Calendar,
    Clock,
    Shield
} from 'lucide-react'

const Verify = () => {
    const [searchParams] = useSearchParams()
    const [verificationStatus, setVerificationStatus] = useState('verifying') // 'verifying', 'success', 'failed'
    const [countdown, setCountdown] = useState(5)

    const success = searchParams.get("success")
    const appointmentId = searchParams.get("appointmentId")

    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    // Function to verify stripe payment
    const verifyStripe = async () => {
        setVerificationStatus('verifying')

        try {
            const { data } = await axios.post(
                backendUrl + "/api/user/verifyStripe",
                { success, appointmentId },
                { headers: { token } }
            )

            if (data.success) {
                setVerificationStatus('success')
                toast.success('Payment verified successfully! 🎉')

                // Start countdown for redirect
                let count = 5
                const interval = setInterval(() => {
                    count--
                    setCountdown(count)

                    if (count === 0) {
                        clearInterval(interval)
                        navigate("/my-appointments")
                    }
                }, 1000)
            } else {
                setVerificationStatus('failed')
                toast.error(data.message || 'Payment verification failed')
            }
        } catch (error) {
            setVerificationStatus('failed')
            toast.error('Something went wrong. Please try again.')
            console.log(error)
        }
    }

    const retryVerification = () => {
        verifyStripe()
    }

    const goToAppointments = () => {
        navigate("/my-appointments")
    }

    useEffect(() => {
        if (token && appointmentId && success !== null) {
            // Small delay for better UX
            setTimeout(() => {
                verifyStripe()
            }, 1000)
        } else if (!token) {
            navigate('/login')
        }
    }, [token])

    const renderVerifyingState = () => (
        <Card className="w-full max-w-md border-0 shadow-2xl bg-card/95 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
                <div className="space-y-6">
                    {/* Loading Animation */}
                    <div className="relative">
                        <div className="w-20 h-20 mx-auto overflow-hidden">
                            <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <CreditCard className="w-8 h-8 text-primary animate-pulse" />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                        <h2 className="text-2xl font-bold text-foreground">
                            Verifying Payment
                        </h2>
                        <p className="text-muted-foreground">
                            Please wait while we confirm your payment...
                        </p>
                    </div>

                    {/* Security Badge */}
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <Shield className="w-4 h-4" />
                        <span>Secured by SSL encryption</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )

    const renderSuccessState = () => (
        <Card className="w-full max-w-md border-0 shadow-2xl bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-8 text-center">
                <div className="space-y-6">
                    {/* Success Icon */}
                    <div className="relative">
                        <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-12 h-12 text-green-600" />
                        </div>
                        {/* Animated checkmark circle */}
                        <div className="absolute inset-0 w-20 h-20 mx-auto border-4 border-green-200 rounded-full animate-ping"></div>
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                        <h2 className="text-2xl font-bold text-green-800">
                            Payment Successful!
                        </h2>
                        <p className="text-green-700">
                            Your appointment has been confirmed. You&#39;ll receive a confirmation email shortly.
                        </p>
                    </div>

                    {/* Success Features */}
                    <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-3 text-green-700">
                            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                <Calendar className="w-3 h-3" />
                            </div>
                            <span>Appointment confirmed in your calendar</span>
                        </div>
                        <div className="flex items-center gap-3 text-green-700">
                            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                <Clock className="w-3 h-3" />
                            </div>
                            <span>Reminder notifications enabled</span>
                        </div>
                    </div>

                    {/* Redirect Info */}
                    <div className="p-4 bg-green-100 rounded-lg">
                        <p className="text-green-800 font-medium">
                            Redirecting to your appointments in {countdown} seconds...
                        </p>
                    </div>

                    {/* Action Button */}
                    <Button
                        onClick={goToAppointments}
                        className="w-full bg-green-600 hover:bg-green-700 text-white"
                    >
                        View My Appointments
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    )

    const renderFailedState = () => (
        <Card className="w-full max-w-md border-0 shadow-2xl bg-gradient-to-br from-red-50 to-rose-50 border-red-200">
            <CardContent className="p-8 text-center">
                <div className="space-y-6">
                    {/* Error Icon */}
                    <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                        <XCircle className="w-12 h-12 text-red-600" />
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                        <h2 className="text-2xl font-bold text-red-800">
                            Payment Verification Failed
                        </h2>
                        <p className="text-red-700">
                            We couldn&#39;t verify your payment. This might be a temporary issue.
                        </p>
                    </div>

                    {/* Help Text */}
                    <div className="p-4 bg-red-100 rounded-lg">
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                            <div className="text-left">
                                <p className="text-red-800 font-medium text-sm mb-1">What to do next:</p>
                                <ul className="text-red-700 text-sm space-y-1">
                                    <li>• Check your bank statement for charges</li>
                                    <li>• Try refreshing this page</li>
                                    <li>• Contact support if issue persists</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <Button
                            onClick={retryVerification}
                            className="w-full bg-red-600 hover:bg-red-700 text-white"
                        >
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Try Again
                        </Button>

                        <Button
                            onClick={goToAppointments}
                            variant="outline"
                            className="w-full border-red-200 text-red-700 hover:bg-red-50"
                        >
                            Go to My Appointments
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4 pt-28">
            <div className="w-full max-w-md">
                {/* Background Decorative Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
                </div>

                {/* Content based on verification status */}
                <div className="relative z-10">
                    {verificationStatus === 'verifying' && renderVerifyingState()}
                    {verificationStatus === 'success' && renderSuccessState()}
                    {verificationStatus === 'failed' && renderFailedState()}
                </div>

                {/* Footer */}
                <div className="text-center mt-8 text-sm text-muted-foreground">
                    <p>Need help? Contact our support team</p>
                </div>
            </div>
        </div>
    )
}

export default Verify