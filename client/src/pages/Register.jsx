import { registerUser } from "../services/authService";
import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Register() {
  const [form, setForm] = useState({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});
const [errors, setErrors] = useState({});
const [showPassword, setShowPassword] = useState(false);
 const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const validateForm = () => {
  const newErrors = {};

  if (!form.name.trim()) {
    newErrors.name = "Full name is required";
  }

  if (!form.email.includes("@")) {
    newErrors.email = "Enter a valid email";
  }

  if (form.password.length < 8) {
    newErrors.password = "Password must be at least 8 characters";
  }

  if (form.password !== form.confirmPassword) {
    newErrors.confirmPassword = "Passwords do not match";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};
 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  try {
    const data = await registerUser({
      name: form.name,
      email: form.email,
      password: form.password,
    });

    localStorage.setItem("token", data.token);

    alert("Registration Successful!");

    console.log(data);

  } catch (error) {
    alert(error.response?.data?.message || "Registration Failed");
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
       <form className="space-y-5 mt-8" onSubmit={handleSubmit}>
        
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
          

          <Button type="submit">
            Create Account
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