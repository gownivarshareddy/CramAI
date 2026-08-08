import Input from "../ui/Input";
import Button from "../ui/Button";

import { useStudy } from "../../context/StudyContext";
import { useNavigate } from "react-router-dom";

import { generateStudyContent } from "../../services/studyService";


function StudyForm() {


  const {
    studyData,
    setStudyData,
    loading,
    setLoading,
  } = useStudy();



  const navigate = useNavigate();



  const {
    topic,
    difficulty,
    questions,
    flashcardsCount,

  } = studyData;



  console.log(
    "CURRENT STUDY DATA:",
    studyData
  );





  const handleGenerate = async () => {



    if (!topic.trim()) {

      alert("Please enter a topic.");
      return;

    }



    if (!questions) {

      alert("Please enter quiz questions.");
      return;

    }



    if (!flashcardsCount) {

      alert("Please enter flashcards count.");
      return;

    }





    try {


      setLoading(true);



      const requestData = {

        topic,

        difficulty,

        questions:Number(questions),

        flashcardsCount:Number(flashcardsCount),

      };



      console.log(
        "SENDING TO BACKEND:",
        requestData
      );





      const response =
        await generateStudyContent(

          requestData.topic,

          requestData.difficulty,

          requestData.questions,

          requestData.flashcardsCount

        );





      console.log(
        "AI RESPONSE:",
        response
      );







      setStudyData({

        ...studyData,


        topic:


          requestData.topic,



        difficulty:


          requestData.difficulty,



        questions:


          requestData.questions,



        flashcardsCount:


          requestData.flashcardsCount,



        summary:


          response.summary || [],



        keyConcepts:


          response.keyConcepts || [],



        flashcards:


          response.flashcards || [],



        quiz:


          response.quiz || [],


      });







      navigate("/summary");



    }
    catch(error){



      console.error(
        "Generate Error:",
        error
      );



      alert(

        error.response?.data?.message ||

        error.response?.data?.error ||

        "Failed to generate study content."

      );



    }
    finally{


      setLoading(false);


    }


  };








  return (

    <div
      className="
      bg-slate-900
      rounded-2xl
      p-8
      mt-10
      "
    >



      <h2
        className="
        text-2xl
        font-bold
        mb-6
        text-white
        "
      >

        Generate Study Guide

      </h2>





      <Input

        label="Topic"

        placeholder="Enter any topic (DBMS, Java, AI...)"

        value={topic || ""}


        onChange={(e)=>

          setStudyData({

            ...studyData,

            topic:e.target.value,

          })

        }

      />








      <div className="mt-6">


        <label className="text-gray-300">

          Difficulty

        </label>



        <select


          value={difficulty || "Easy"}


          onChange={(e)=>

            setStudyData({

              ...studyData,

              difficulty:e.target.value,

            })

          }


          className="
          w-full
          mt-2
          bg-slate-800
          rounded-xl
          p-3
          border
          border-slate-700
          text-white
          "

        >


          <option value="Easy">
            Easy
          </option>


          <option value="Medium">
            Medium
          </option>


          <option value="Hard">
            Hard
          </option>



        </select>



      </div>









      <div className="mt-6">


        <label className="text-gray-300">

          Number of Quiz Questions

        </label>



        <input


          type="number"


          min="5"


          max="30"



          value={questions || 10}



          onChange={(e)=>

            setStudyData({

              ...studyData,

              questions:
                Number(e.target.value),

            })

          }



          className="
          w-full
          mt-2
          bg-slate-800
          rounded-xl
          p-3
          border
          border-slate-700
          text-white
          "


        />



      </div>









      <div className="mt-6">


        <label className="text-gray-300">


          Number of Flashcards


        </label>



        <input


          type="number"


          min="5"


          max="30"



          value={flashcardsCount || 10}



          onChange={(e)=>

            setStudyData({

              ...studyData,

              flashcardsCount:
                Number(e.target.value),

            })

          }




          className="
          w-full
          mt-2
          bg-slate-800
          rounded-xl
          p-3
          border
          border-slate-700
          text-white
          "


        />



      </div>









      <div className="mt-8">



        <Button

          onClick={handleGenerate}

          disabled={loading}

        >


          {

            loading

            ?

            "Generating..."

            :

            "🚀 Generate Study Guide"


          }



        </Button>



      </div>





    </div>


  );

}



export default StudyForm;