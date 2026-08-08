import { Navigate, useNavigate } from "react-router-dom";
import {
  FaBookOpen,
  FaLightbulb,
  FaLayerGroup,
  FaQuestionCircle,
  FaRobot,
} from "react-icons/fa";

import Layout from "../components/layout/Layout";
import Button from "../components/ui/Button";
import SummaryCard from "../components/summary/SummaryCard";
import { useStudy } from "../context/StudyContext";


function Study() {

  const { studyData } = useStudy();

  const navigate = useNavigate();



  // Redirect if no topic exists
  if (!studyData.topic) {

    return (
      <Navigate 
        to="/dashboard"
        replace
      />
    );

  }



  return (

    <Layout>

      <div className="max-w-6xl mx-auto">


        {/* Header */}

        <div className="mb-10">


          <h1 className="text-4xl font-bold text-white flex items-center gap-3">

            <FaBookOpen className="text-cyan-400" />

            {studyData.topic}

          </h1>



          <p className="text-gray-400 mt-3">

            Read the summary carefully before moving to flashcards or quiz.
            You can ask AI Tutor if you have doubts.

          </p>


        </div>




        {/* Generated Content */}

        <div className="grid gap-8">


          <SummaryCard

            title="Summary"

            icon={<FaBookOpen />}

            points={
              studyData.summary || []
            }

          />



          <SummaryCard

            title="Key Concepts"

            icon={<FaLightbulb />}

            points={
              studyData.keyConcepts || []
            }

          />


        </div>




        {/* Actions */}

        <div className="grid md:grid-cols-3 gap-6 mt-10">



          <Button

            onClick={() => navigate("/tutor")}

          >

            <FaRobot className="inline mr-2" />

            Ask AI Tutor


          </Button>





          <Button

            onClick={() => navigate("/flashcards")}

          >

            <FaLayerGroup className="inline mr-2" />

            Study Flashcards


          </Button>





          <Button

            onClick={() => navigate("/quiz")}

          >

            <FaQuestionCircle className="inline mr-2" />

            Start Quiz


          </Button>



        </div>



      </div>


    </Layout>

  );

}


export default Study;