import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../components/ui/Loader";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import { registerUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";


function Register() {

  const navigate = useNavigate();

  const {
    user,
    loading,
    setUser
  } = useAuth();



  const [form, setForm] = useState({

    name: "",
    email: "",
    password: "",
    confirmPassword: "",

  });



  const [errors, setErrors] = useState({});

  const [isSubmitting, setIsSubmitting] = useState(false);





  if (loading) {

    return (
      <Loader text="Checking Account..." />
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






  const validateForm = () => {

    const newErrors = {};



    if (!form.name.trim()) {

      newErrors.name =
        "Full name is required";

    }



    if (!form.email.includes("@")) {

      newErrors.email =
        "Enter a valid email";

    }



    if (form.password.length < 8) {

      newErrors.password =
        "Password must be at least 8 characters";

    }



    if (form.password !== form.confirmPassword) {

      newErrors.confirmPassword =
        "Passwords do not match";

    }



    setErrors(newErrors);



    return Object.keys(newErrors).length === 0;

  };







  const handleSubmit = async (e) => {

    e.preventDefault();



    if (!validateForm()) {

      return;

    }





    try {


      setIsSubmitting(true);




      const data = await registerUser({

        name: form.name,

        email: form.email,

        password: form.password,

      });





      // Save JWT token

      localStorage.setItem(

        "token",

        data.token

      );





      // Save user details

      localStorage.setItem(

        "user",

        JSON.stringify(data.user)

      );





      // Update AuthContext

      setUser(data.user);





      toast.success(

        "Registration Successful!"

      );





      navigate("/dashboard");




    } catch(error) {


      console.error(error);



      toast.error(

        error.response?.data?.message ||

        "Registration Failed"

      );



    } finally {


      setIsSubmitting(false);


    }


  };







  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">


      <div className="w-full max-w-md bg-slate-900 rounded-2xl shadow-xl p-8">



        <h1 className="text-4xl font-bold text-white text-center">

          Create Account 🚀

        </h1>




        <p className="text-gray-400 text-center mt-3">

          Start preparing smarter with CramAI.

        </p>






        <form

          className="space-y-5 mt-8"

          onSubmit={handleSubmit}

        >





          <Input

            label="Full Name"

            name="name"

            value={form.name}

            onChange={handleChange}

            placeholder="Enter your full name"

            error={errors.name}

          />






          <Input

            label="Email"

            type="email"

            name="email"

            value={form.email}

            onChange={handleChange}

            placeholder="Enter your email"

            error={errors.email}

          />






          <Input

            label="Password"

            type="password"

            name="password"

            value={form.password}

            onChange={handleChange}

            placeholder="Create a password"

            error={errors.password}

          />







          <Input

            label="Confirm Password"

            type="password"

            name="confirmPassword"

            value={form.confirmPassword}

            onChange={handleChange}

            placeholder="Confirm your password"

            error={errors.confirmPassword}

          />







          <Button

            type="submit"

            disabled={isSubmitting}

          >

            {
              isSubmitting

              ? "Creating Account..."

              : "Create Account"
            }


          </Button>





        </form>







        <p className="text-center text-gray-400 mt-6">


          Already have an account?




          <Link

            to="/login"

            className="text-cyan-400 ml-2 hover:underline"

          >

            Login

          </Link>




        </p>





      </div>


    </div>


  );

}


export default Register;