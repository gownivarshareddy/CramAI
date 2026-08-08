import { useEffect, useState } from "react";
import {
  FaUserCircle,
  FaBookOpen,
  FaQuestionCircle,
  FaBullseye,
  FaEdit,
  FaSave,
  FaTimes,
} from "react-icons/fa";

import toast from "react-hot-toast";

import Layout from "../components/layout/Layout";
import Loader from "../components/ui/Loader";

import { useAuth } from "../context/AuthContext";

import {
  getProfile,
  updateProfile,
} from "../services/authService";

function Profile() {

  const { user, setUser } = useAuth();

  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {

      const data = await getProfile();

      if (data.success) {

        setProfile(data.user);

        setFormData({
          name: data.user.name,
          email: data.user.email,
        });

      }

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSave = async () => {

    try {

      const data = await updateProfile(formData);

      if (data.success) {

        setUser(data.user);

        setProfile({
          ...profile,
          ...data.user,
        });

        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        toast.success("Profile Updated");

        setEditing(false);

      }

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Update Failed"
      );

    }

  };

  if (loading) {

    return (
      <Loader text="Loading Profile..." />
    );

  }

  return (

    <Layout>

      <div className="max-w-6xl mx-auto">

        {/* Profile Header */}

        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8">

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-6">

              <FaUserCircle className="text-cyan-400 text-7xl" />

              <div>

                {editing ? (

                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-slate-800 px-4 py-2 rounded-xl text-2xl text-white"
                  />

                ) : (

                  <h1 className="text-4xl font-bold text-white">
                    {profile.name}
                  </h1>

                )}

                {editing ? (

                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-slate-800 px-4 py-2 rounded-xl mt-3 text-white"
                  />

                ) : (

                  <p className="text-gray-400 mt-3">
                    {profile.email}
                  </p>

                )}

                <p className="text-gray-500 mt-2">
                  Joined:
                  {" "}
                  {new Date(profile.createdAt).toLocaleDateString()}
                </p>

              </div>

            </div>

            {editing ? (

              <div className="flex gap-3">

                <button
                  onClick={handleSave}
                  className="bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl text-white flex items-center gap-2"
                >
                  <FaSave />
                  Save
                </button>

                <button
                  onClick={() => setEditing(false)}
                  className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-xl text-white flex items-center gap-2"
                >
                  <FaTimes />
                  Cancel
                </button>

              </div>

            ) : (

              <button
                onClick={() => setEditing(true)}
                className="bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl text-white flex items-center gap-2"
              >
                <FaEdit />
                Edit
              </button>

            )}

          </div>
        </div>
                {/* Statistics */}

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <ProfileCard
            icon={<FaBookOpen />}
            title="Study Sessions"
            value={profile.totalSessions || 0}
            color="text-cyan-400"
          />

          <ProfileCard
            icon={<FaQuestionCircle />}
            title="Quizzes"
            value={profile.totalQuizzes || 0}
            color="text-green-400"
          />

          <ProfileCard
            icon={<FaBullseye />}
            title="Average Score"
            value={`${profile.averageScore || 0}%`}
            color="text-yellow-400"
          />

        </div>

      </div>

    </Layout>

  );

}

function ProfileCard({
  icon,
  title,
  value,
  color,
}) {

  return (

    <div
      className="
      bg-slate-900
      border
      border-slate-800
      rounded-2xl
      p-6
      "
    >

      <div
        className={`${color} text-3xl mb-4`}
      >
        {icon}
      </div>

      <p className="text-gray-400">
        {title}
      </p>

      <h2
        className="
        text-3xl
        font-bold
        text-white
        mt-2
        "
      >
        {value}
      </h2>

    </div>

  );

}

export default Profile;