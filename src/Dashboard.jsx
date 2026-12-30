
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { dashboardUser } from "./Services/Allapi";

function Dashboard() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: ""
    });

    useEffect(() => {

        const getUser = async () => {

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
            }
            else {
                try {

                    const result = await dashboardUser(token);

                    setUser({
                        name: result.data.name,
                        email: result.data.email
                    });

                }
                catch (error) {

                    toast.error("Please login again");
                    navigate("/login");

                }
            }

        };

        getUser();

    }, []);

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        toast.success("Logout successful");

        navigate("/login");

    };

    return (

        <div
            className="min-h-screen bg-cover bg-center"
            style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1557683316-973673baf926?w=1600')"
            }}
        >

            <div className="bg-white/80 shadow p-5 flex justify-between items-center">

                <h2 className="text-2xl font-bold text-blue-600">
                    My Dashboard
                </h2>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600"
                >
                    Logout
                </button>

            </div>

            <div className="flex justify-center items-center mt-20 px-4">

                <div className="bg-white/90 backdrop-blur-sm shadow-lg rounded-xl p-10 w-full max-w-lg text-center">

                    <div className="text-6xl mb-4 font-extrabold text-blue-500">
                        Hi !
                    </div>

                    <h1 className="text-3xl font-bold text-gray-800 mb-3">
                        Welcome {user.name}
                    </h1>

                    <p className="text-gray-500 mb-6">
                        You have successfully logged in!
                    </p>

                   

                    <p className="text-green-600 mt-5 font-semibold">
                        * Account Active
                    </p>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;
