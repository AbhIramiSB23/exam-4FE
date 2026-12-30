import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "./Services/Allapi";

function Login() {

    const navigate = useNavigate();

    const [userData, setUserData] = useState({
        email: "",
        password: ""
    });

    const handleLogin = async () => {

        const { email, password } = userData;

        if (!email || !password) {
            toast.error("Please fill all fields");
            return;
        }

        try {

            const result = await loginUser(userData);

            if (result.status === 200) {

                localStorage.setItem(
                    "token",
                    result.data.token
                );

                localStorage.setItem(
                    "user",
                    JSON.stringify(result.data.user)
                );

                toast.success("Login Successful");

                navigate("/dashboard");

            }

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Login Failed"
            );

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded-lg shadow-lg w-96">

                <h1 className="text-2xl font-bold text-center mb-6">
                    Login
                </h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    className="w-full border p-3 mb-4 rounded"
                    value={userData.email}
                    onChange={(e) =>
                        setUserData({
                            ...userData,
                            email: e.target.value
                        })
                    }
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    className="w-full border p-3 mb-4 rounded"
                    value={userData.password}
                    onChange={(e) =>
                        setUserData({
                            ...userData,
                            password: e.target.value
                        })
                    }
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
                >
                    Login
                </button>

                <p className="text-center mt-4">
                    Don't have an account?{" "}
                    <Link to="/" className="text-blue-600">
                        Register
                    </Link>
                </p>

            </div>

        </div>

    );

}

export default Login;