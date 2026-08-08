import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Layout from "../components/layout/Layout";

import {
  FaBookOpen,
  FaLayerGroup,
  FaQuestionCircle,
  FaUpload,
  FaFire,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

import StatCard from "../components/dashboard/StatCard";
import RecentSessions from "../components/dashboard/RecentSessions";

import { getDashboardStats } from "../services/studyService";



function Dashboard() {


  const navigate = useNavigate();


  const { user } = useAuth();


  const [stats, setStats] = useState({

    totalSessions: 0,

    totalQuizzes: 0,

    averageScore: 0,

    recentSessions: []

  });



  const [loading, setLoading] = useState(true);



  useEffect(() => {

    loadDashboard();

  }, []);





  const loadDashboard = async () => {


    try {


      const data = await getDashboardStats();


      console.log(
        "Dashboard Response:",
        data
      );



      if(data.success){


        setStats(
          data.stats
        );


      }



    }

    catch(error){


      console.log(
        "Dashboard Error:",
        error
      );


    }

    finally{


      setLoading(false);


    }


  };






  return (


    <Layout>


      <div className="max-w-6xl mx-auto">





        {/* HERO SECTION */}


        <div className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-10
        ">



          <h1 className="
          text-4xl
          font-bold
          text-white
          ">


            Welcome,
            {" "}
            {user?.name || "Student"}


          </h1>



          <p className="
          text-gray-400
          mt-3
          text-lg
          ">


            Prepare for your exams faster with
            AI-powered summaries, flashcards and quizzes.


          </p>





          <button

            onClick={() =>
              navigate("/upload")
            }


            className="
            mt-8
            bg-cyan-500
            hover:bg-cyan-600
            text-white
            px-8
            py-4
            rounded-xl
            font-semibold
            flex
            items-center
            gap-3
            "

          >


            <FaUpload/>

            Upload Exam PDF


          </button>



        </div>








        {/* STATS */}



        <div className="
        grid
        md:grid-cols-4
        gap-6
        mt-10
        ">



          <StatCard

            title="Study Sessions"

            value={
              stats.totalSessions
            }

            icon={
              <FaBookOpen/>
            }

          />




          <StatCard

            title="Quizzes Taken"

            value={
              stats.totalQuizzes
            }

            icon={
              <FaQuestionCircle/>
            }

          />





          <StatCard

            title="Average Score"

            value={
              `${stats.averageScore}%`
            }

            icon={
              <FaFire/>
            }

          />





          <StatCard

            title="Last Topic"

            value={
              stats.recentSessions?.length > 0
              ?
              stats.recentSessions[0].topic
              :
              "None"
            }

            icon={
              <FaLayerGroup/>
            }

          />



        </div>









        {/* FEATURES */}



        <div className="
        grid
        md:grid-cols-4
        gap-6
        mt-10
        ">



          <DashboardCard

            icon={
              <FaBookOpen/>
            }

            title="AI Summary"

            description=
            "Convert long notes into short revision points."

            onClick={() =>
              navigate("/summary")
            }

          />





          <DashboardCard

            icon={
              <FaLayerGroup/>
            }

            title="Flashcards"

            description=
            "Practice important concepts quickly."

            onClick={() =>
              navigate("/flashcards")
            }

          />






          <DashboardCard

            icon={
              <FaQuestionCircle/>
            }

            title="Mock Quiz"

            description=
            "Test your preparation with AI questions."

            onClick={() =>
              navigate("/quiz")
            }

          />






          <DashboardCard

            icon={
              <FaFire/>
            }

            title="Study Streak"

            description=
            "Track your daily preparation."

            onClick={() =>
              navigate("/profile")
            }

          />



        </div>









        {/* RECENT SESSIONS */}



        <div className="mt-10">


          <RecentSessions

            sessions={
              stats.recentSessions
            }

          />


        </div>









        {/* QUICK ACTIONS */}



        <div className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-8
        mt-10
        ">


          <h2 className="
          text-2xl
          font-bold
          text-white
          mb-5
          ">


            Quick Actions


          </h2>





          <div className="
          flex
          flex-wrap
          gap-5
          ">




            <button

              onClick={() =>
                navigate("/upload")
              }

              className="
              bg-green-500
              hover:bg-green-600
              text-white
              px-6
              py-3
              rounded-xl
              flex
              items-center
              gap-2
              "

            >


              <FaUpload/>

              Upload Notes PDF


            </button>







            <button

              onClick={() =>
                navigate("/tutor")
              }


              className="
              border
              border-slate-700
              text-gray-300
              px-6
              py-3
              rounded-xl
              "


            >

              Ask AI Tutor

            </button>




          </div>



        </div>





      </div>


    </Layout>


  );


}









function DashboardCard({

  icon,

  title,

  description,

  onClick

}) {



  return (


    <button

      onClick={onClick}


      className="
      bg-slate-900
      border
      border-slate-800
      rounded-2xl
      p-6
      text-left
      hover:border-cyan-400
      transition
      "


    >


      <div className="
      text-cyan-400
      text-3xl
      mb-4
      ">

        {icon}

      </div>




      <h3 className="
      text-white
      text-xl
      font-bold
      ">

        {title}

      </h3>




      <p className="
      text-gray-400
      mt-2
      ">

        {description}

      </p>



    </button>


  );


}






export default Dashboard;