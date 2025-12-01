import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const BASE_URL = import.meta.env.VITE_API_URL || "https://qrqvsrcm-4500.inc1.devtunnels.ms";

function Login() {
    const [userId, setUserId] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!userId || !password) {
            toast.error("Please enter both user ID and password");
            return;
        }

        setIsLoading(true);
        try {
            const { data, status } = await axios.post(
                `${BASE_URL}/api/auth/login`,
                { userId, password }
            );
            console.log(data.user);


            if (status !== 200) throw new Error("Login failed");

            const { token, user } = data;

            localStorage.setItem("token", token);
            if (user) {
                localStorage.setItem("user", JSON.stringify(user));
            }

            toast.success("Login successful!", { id: "loginSuccess" });

            // Redirect or update UI after successful login
            window.location.href = "/dashboard";
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed", { id: "loginError" });
            console.error("Login error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    //   return (
    //     <div className="h-screen flex">
    //       {/* Left Section - Gradient Background */}
    //       <div className="hidden md:flex md:w-2/5 bg-gradient-to-r from-sky-200 via-indigo-200 to-purple-200 text-slate-700 shadow-inner shadow-indigo-200"></div>

    //       {/* Right Section - Login Form */}
    //       <div className="w-full bg-white flex items-center justify-center px-6 py-12 min-h-screen">
    //         <div className="w-full">
    //           {/* Logo Section */}
    //           <div className="text-center mb-12">
    //             <div className="flex items-center justify-center gap-2 mb-2">
    //               <h1 className="text-4xl font-bold text-indigo-800">LUDO</h1>
    //             </div>
    //             <div className="flex items-center justify-center gap-2 text-sm text-indigo-700">
    //               <span>ADMIN</span>
    //               <span className="w-1 h-1 rounded-full bg-indigo-700"></span>
    //               <span>PANEL</span>
    //             </div>
    //           </div>

    //           {/* Login Form */}
    //           <form onSubmit={handleSubmit} className="space-y-6">
    //             <div>
    //               <label htmlFor="userId" className="block text-sm font-medium text-slate-700 mb-2">
    //                 User Id
    //               </label>
    //               <input
    //                 id="userId"
    //                 type="text"
    //                 placeholder="Enter User Id"
    //                 value={userId}
    //                 onChange={(e) => setUserId(e.target.value)}
    //                 className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-slate-700"
    //                 disabled={isLoading}
    //               />
    //             </div>
    //             <div>
    //               <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
    //                 Password
    //               </label>
    //               <input
    //                 id="password"
    //                 type="password"
    //                 placeholder="Enter Password"
    //                 value={password}
    //                 onChange={(e) => setPassword(e.target.value)}
    //                 className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-slate-700"
    //                 disabled={isLoading}
    //               />
    //             </div>
    //             <button
    //               type="submit"
    //               disabled={isLoading}
    //               className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
    //             >
    //               {isLoading ? "Logging in..." : "Login"}
    //             </button>
    //           </form>
    //         </div>
    //       </div>
    //     </div>
    //   );

    return (
        <>
            {/* // new UI  */}

            <div class="h-screen w-screen flex overflow-hidden">

                <div
                    class="hidden lg:flex w-full lg:w-1/2 login_img_section
          justify-around items-center"
                >
                    <div
                        class=" 
                  bg-black 
                  opacity-20 
                  inset-0 
                  z-0"
                    ></div>
                    <div class="w-full mx-auto px-4 md:px-10 flex-col items-center space-y-6 border-slate-200 bg-gradient-to-r from-sky-300 via-indigo-300 to-purple-300 text-slate-900 shadow-inner shadow-indigo-300 h-screen">
                        <div class="flex justify-center lg:justify-start mt-6"></div>
                    </div>
                </div>
                <div class="flex w-full lg:w-1/2 justify-center items-center bg-white space-y-8">
                    <div class="w-full px-8 md:px-32 lg:px-24">
                        <div className="flex flex-col items-center justify-center ">
                            {/* <h1 class="text-gray-800 font-bold text-2xl mb-1 text-center">Selecta Digital Prescription Tracker</h1> */}
                        </div>

                        <form class=" rounded-md p-5">
                            <div className="flex flex-col items-center justify-center ">
                                <h1 class="text-gray-800 font-bold text-2xl mb-1">Login</h1>
                                <p class="text-lg font-bold text-gray-600 mb-8 text-center">
                                    Welcome back! Please login to your account.
                                </p>
                            </div>

                            <label htmlFor="" className="font-bold">
                                Username
                            </label>
                            <div class="flex items-center border-2 mb-8 py-2 px-3 rounded-full">
                                <input
                                    id="name"
                                    value={userId}
                                    onChange={(e) => setUserId(e.target.value)}
                                    class=" pl-2 w-full outline-none border-none "
                                    type="text"
                                    name="name"
                                    placeholder=""
                                />
                            </div>

                            <label htmlFor="" className="font-bold">
                                Password
                            </label>
                            <div class="flex items-center border-2 sm:mb-0 py-2 px-3 rounded-full ">
                                <input
                                    class="pl-2 w-full outline-none border-none"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    name="password"
                                    id="password"
                                    placeholder=""
                                />
                            </div>
                            

                            <div className="flex items-center justify-center">
                                <button
                                    type="submit"
                                    onClick={handleSubmit}
                                    class="block w-[250px] border-slate-200 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 text-slate-900 shadow-inner shadow-indigo-500 mt-10  py-2 rounded-full  hover:-translate-y-1 transition-all duration-500 text-white text-[18px] mb-2"
                                >
                                    Login
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;

