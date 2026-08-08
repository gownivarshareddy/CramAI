import { useLocation, useNavigate, Navigate } from "react-router-dom";

import {
  FaTrophy,
  FaCheckCircle,
  FaTimesCircle,
  FaHome,
} from "react-icons/fa";


import Layout from "../components/layout/Layout";
import Button from "../components/ui/Button";

import { useStudy } from "../context/StudyContext";



function Results() {


  const navigate = useNavigate();


  const location = useLocation();


  const { studyData } = useStudy();




  const result =
    location.state ||
    JSON.parse(
      localStorage.getItem("quizResult")
    );





  if(!result){

    return (

      <Navigate
        to="/dashboard"
        replace
      />

    );

  }






  const {

    score = 0,

    total = 0,

    percentage = 0

  } = result;









  const getMessage = ()=>{


    if(percentage >= 90)

      return "Excellent! 🔥";


    if(percentage >= 70)

      return "Great job! Keep improving 🚀";


    if(percentage >= 50)

      return "Good attempt! Practice more 📚";


    return "Keep learning. You can improve 💪";


  };









  return (


    <Layout>


      <div className="max-w-3xl mx-auto">



        <div
          className="
          bg-slate-900
          border
          border-slate-800
          rounded-3xl
          p-10
          text-center
          "
        >




          <FaTrophy

            className="
            text-yellow-400
            text-6xl
            mx-auto
            "

          />





          <h1
            className="
            text-4xl
            font-bold
            text-white
            mt-5
            "
          >

            Quiz Completed 🎉

          </h1>






          <p
            className="
            text-gray-400
            mt-3
            "
          >

            Topic:

            <span
              className="
              text-cyan-400
              ml-2
              font-semibold
              "
            >

              {studyData.topic}

            </span>


          </p>









          <div
            className="
            mt-8
            grid
            md:grid-cols-3
            gap-5
            "
          >



            <ResultCard

              title="Score"

              value={`${score}/${total}`}

              icon={<FaCheckCircle/>}

            />






            <ResultCard

              title="Accuracy"

              value={`${percentage}%`}

              icon={<FaTrophy/>}

            />







            <ResultCard

              title="Status"

              value={
                percentage >= 50
                ?
                "Passed"
                :
                "Retry"
              }

              icon={<FaTimesCircle/>}

            />




          </div>









          <h2
            className="
            text-2xl
            text-cyan-400
            font-bold
            mt-10
            "
          >

            {getMessage()}

          </h2>









          <Button

            onClick={()=>{


              localStorage.removeItem(
                "quizResult"
              );


              navigate("/dashboard");


            }}

            className="mt-8"

          >

            <FaHome/>

            Go Dashboard


          </Button>






        </div>



      </div>


    </Layout>


  );

}









function ResultCard({

  title,

  value,

  icon

}){


return (

<div
className="
bg-slate-800
rounded-2xl
p-5
"
>


<div
className="
text-cyan-400
text-3xl
mb-3
"
>

{icon}

</div>



<p
className="
text-gray-400
"
>

{title}

</p>



<h2
className="
text-white
text-3xl
font-bold
mt-2
"
>

{value}

</h2>


</div>


);


}



export default Results;