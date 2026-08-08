import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../components/ui/Loader";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";


function Login() {

  const navigate = useNavigate();

  const {
    user,
    loading,
    setUser
  } = useAuth();



  const [form, setForm] = useState({
    email: "",
    password: "",
  });



  const [isSubmitting, setIsSubmitting] = useState(false);




  if (loading) {

    return (
      <Loader text="Checking Login..." />
    );

  }




  if (user) {

    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );

  }





  const handleChange = (e) => {

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  };






  const handleSubmit = async (e) => {

    e.preventDefault();



    if (!form.email || !form.password) {

      toast.error(
        "Please fill all fields"
      );

      return;

    }




    try {


      setIsSubmitting(true);



      const data = await loginUser({

        email: form.email,

        password: form.password,

      });




      // Save token

      localStorage.setItem(
        "token",
        data.token
      );



      // Save user permanently

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );



      // Update AuthContext

      setUser(data.user);




      toast.success(
        "Login Successful!"
      );



      navigate("/dashboard");



    } catch(error) {


      console.error(error);


      toast.error(

        error.response?.data?.message ||

        "Login Failed"

      );


    } finally {


      setIsSubmitting(false);

    }

  };







  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">


      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl shadow-xl">


        <h1 className="text-4xl font-bold text-center text-white">

          Welcome Back 👋

        </h1>



        <p className="text-center text-gray-400 mt-3">

          Login to continue your study journey.

        </p>





        <form
          className="space-y-5 mt-8"
          onSubmit={handleSubmit}
        >


          <Input

            label="Email"

            type="email"

            name="email"

            value={form.email}

            onChange={handleChange}

            placeholder="Enter your email"

          />




          <Input

            label="Password"

            type="password"

            name="password"

            value={form.password}

            onChange={handleChange}

            placeholder="Enter your password"

          />





          <Button

            type="submit"

            disabled={isSubmitting}

          >

            {
              isSubmitting
              ? "Logging in..."
              : "Login"
            }


          </Button>



        </form>





        <p className="text-center text-gray-400 mt-6">

          Don't have an account?


          <Link

            to="/register"

            className="text-cyan-400 ml-2 hover:underline"

          >

            Register

          </Link>


        </p>



      </div>


    </div>

  );

}


export default Login;