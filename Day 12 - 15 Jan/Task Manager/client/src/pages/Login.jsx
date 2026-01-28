import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Textbox from '../components/Forms/Textbox.jsx';
import Button from '../components/Forms/Button.jsx';

function Login() {
    const {user} = useSelector((state) => state.auth) // Replace with actual user authentication logic
    const {
        register, 
        handleSubmit,
        formState: { errors }   
    } = useForm();

    const navigate = useNavigate();
    
    const submithandler = async (data) => {
        console.log(data);
    };

    useEffect(()=>{
        user && navigate('/dashboard');
    }, [user]);

    console.log("User from login page:", user);


  return (
    <div className="w-full min-h-screen flex items-center justify-center flex-col lg:flex-row bg-gray-100 ">

        <div className='w-full md:w-auto flex gap-0 md:gap-40 flex-col md:flex-row items-center justify-center'>
            {/* left side */}
            <div className="w-full h-full lg:w-2/3 flex flex-col items-center justify-center">
                <div className='w-full md:max-w-lg 2xl:max-w-3xl flex flex-col items-center justify-center gap-5 md:gap-y-10 2xl:-mt-20'>
                    <span className='flex gap-1 py-1 px-3 border rounded-full text-sm md:text-base border-gray-300 text-gray-600'>
                        Manage All Your Tasks Effortlessly
                    </span>
                    <p className='flex flex-col gap-0 md:gap-4 text-4xl md:text-6xl 2xl:text-7xl font-black text-center text-blue-700'>
                        <span>Cloud Based</span>
                        <span>Task Manager</span>
                    </p>
                    <div className='cell'>
                        <div className='circle rotate-in-up-left'></div>
                    </div>
                </div>
            </div>
            {/* right side */}
            <div className='w-full md:w-1/3 p-4 md:p-1 flex flex-col items-center justify-center'>
                <form onSubmit={handleSubmit(submithandler)}
                className='form-container  w-full md:w-[400px] flex flex-col gap-8 bg-white px-10 py-14 '>
                    <div>
                        <p className='text-blue-600 text-3xl font-bold text-center'>Welcome Back!</p>
                        <p className='text-center text-base text-gray-700'>Keep All Your Credentials Safe</p>
                    </div>

                    <div className = "flex flex-col gap-y-5">
                        <Textbox 
                        placeholder="Enter your email"
                        type="email"
                        name= "email"
                        label="Email Address"
                        register= {register("email",{
                            required: "Email is required",
                        })}
                        error = {errors.email? errors.email.message : "Entered email is Invalid"}
                        className="w-full rounded-full m-1 "
                    />
                        <Textbox 
                        placeholder="Enter your password"
                        type="password"
                        name= "password"
                        label="Password"
                        register= {register("password",{
                            required: "Password is required",
                        })}
                        error = {errors.password? errors.password.message : "Entered password is Invalid"}
                        className="w-full rounded-full m-1 "
                    />
                    <span className="text-sm text-gray-600 hover:text-blue-600 hover:underline cursor-pointer">
                        Forgot Password?
                    </span>

                    <Button type="submit" label="Login"
                    className="w-full h-10 bg-blue-700 text-white rounded-full "/>

                    </div>
                </form>
            </div>
        </div>
      
    </div>
    
  )
}

export default Login
