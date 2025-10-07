import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Eye, EyeOff, User, Mail, Key } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LoginCard = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        rememberMe: false,
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Auto redirect if logged in
    useEffect(() => {
        const token = localStorage.getItem("token");
        console.log("Token in LoginCard:", token);
        if (token) {
            navigate('/home');
        }
    }, []);

    const validateForm = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (formData.username !== "emilys")
            newErrors.username = "Username must be 'emilys'";
        if (!emailRegex.test(formData.email))
            newErrors.email = "Enter a valid email (e.g. example@gmail.com)";
        if (formData.password.length < 8)
            newErrors.password = "Password must be at least 8 characters long";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        try {
            const response = await fetch('https://dummyjson.com/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({

                    username: `${formData.username}`,
                    password: `emilyspass`,
                    expiresInMins: 30, // optional, defaults to 60
                }),
                // credentials: 'include' // Include cookies (e.g., accessToken) in the request
            });
            if (!response.ok) throw new Error("Invalid credentials");

            const data = await response.json();
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data));
            alert("Login successful!");
            navigate('/home'); 
        } catch (err) {
            alert("Login failed! Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-[761px] h-[949px] bg-secondary border rounded-[20px] border-[1px] p-[40px]">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 text-left">Welcome to</h1>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent text-left">
                    Unstop
                </h2>
            </div>

          
            <div className="space-y-4 mb-6">
                <Button
                    variant="outline"
                    className="w-full h-[78px] text-gray-700 border-gray-300 hover:bg-gray-50 bg-transparent"
                >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                    </svg>
                    Login with Google
                </Button>

                <Button
                    variant="outline"
                    className="w-full h-[78px] text-gray-700 border-gray-300 hover:bg-gray-50 bg-transparent rounded-2xl"
                >
                    <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Login with Facebook
                </Button>
            </div>

          
            <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">OR</span>
                </div>
            </div>

          
            <form onSubmit={handleSubmit} className="space-y-4">
          
                <div className="flex items-center bg-gray-100 rounded-2xl p-4 w-full h-[85px]">
                    <User className="w-8 h-8 text-gray-800 mr-4" />
                    <div className="flex flex-col w-full">
                        <label className="text-sm text-gray-500">Username</label>
                        <input
                            type="text"
                            placeholder="username"
                            value={formData.username}
                            onChange={(e) =>
                                setFormData({ ...formData, username: e.target.value })
                            }
                            className="text-lg font-semibold text-gray-900 bg-transparent focus:outline-none"
                        />
                    </div>
                </div>
                {errors.username && (
                    <p className="text-red-500 text-sm mt-[-8px]">{errors.username}</p>
                )}

                
                <div className="flex items-center bg-gray-100 rounded-2xl p-4 w-full h-[85px]">
                    <Mail className="w-8 h-8 text-gray-800 mr-4" />
                    <div className="flex flex-col w-full">
                        <label className="text-sm text-gray-500">Email</label>
                        <input
                            type="email"
                            placeholder="example@gmail.com"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                            }
                            className="text-lg font-semibold text-gray-900 bg-transparent focus:outline-none"
                        />
                    </div>
                </div>
                {errors.email && (
                    <p className="text-red-500 text-sm mt-[-8px]">{errors.email}</p>
                )}

              
                <div className="flex items-center bg-gray-100 rounded-2xl p-4 w-full h-[85px]">
                    <Key className="w-6 h-6 text-gray-800 mr-4" />
                    <div className="flex flex-col w-full relative">
                        <label className="text-sm text-gray-500">Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="********"
                            value={formData.password}
                            onChange={(e) =>
                                setFormData({ ...formData, password: e.target.value })
                            }
                            className="text-lg font-semibold text-gray-900 bg-transparent focus:outline-none pr-8"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-0 bottom-0 translate-y-[2px] text-gray-600 hover:text-gray-800"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
                {errors.password && (
                    <p className="text-red-500 text-sm mt-[-8px]">{errors.password}</p>
                )}

      
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="remember"
                            checked={formData.rememberMe}
                            onCheckedChange={(checked) =>
                                setFormData({ ...formData, rememberMe: checked })
                            }
                        />
                        <label htmlFor="remember" className="text-sm text-gray-700 cursor-pointer">
                            Remember me
                        </label>
                    </div>
                    <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700">
                        Forgot Password?
                    </a>
                </div>

                <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-[77px] bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium"
                >
                    {loading ? "Logging in..." : "Login"}
                </Button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-6">
                Don't have an account?{" "}
                <a href="#" className="text-indigo-600 hover:text-indigo-700 font-medium">
                    Register
                </a>
            </p>
        </div>
    );
};

export default LoginCard;
