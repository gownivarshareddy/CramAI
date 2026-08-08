import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import {
  FaLayerGroup,
  FaArrowLeft,
  FaArrowRight,
  FaBookOpen,
  FaRedo,
  FaQuestionCircle,
} from "react-icons/fa";

import Layout from "../components/layout/Layout";
import Flashcard from "../components/flashcards/Flashcard";
import Button from "../components/ui/Button";

import { useStudy } from "../context/StudyContext";



function Flashcards() {


  const navigate = useNavigate();


  const { studyData } = useStudy();



  const [currentIndex,setCurrentIndex] =
    useState(0);





  useEffect(()=>{

    setCurrentIndex(0);

  },[studyData.topic]);









  if(
    !studyData ||
    !studyData.topic
  ){

    return (

      <Navigate
        to="/dashboard"
        replace
      />

    );

  }








  if(
    !studyData.flashcards ||
    studyData.flashcards.length === 0
  ){

    return (

      <div className="
      min-h-screen
      bg-slate-950
      flex
      items-center
      justify-center
      text-white
      ">

        No flashcards generated.

      </div>

    );

  }








  const selectedFlashcards =

    studyData.flashcards.slice(

      0,

      studyData.flashcardsCount ||

      studyData.flashcards.length

    );







  const currentCard =
    selectedFlashcards[currentIndex];







  const progress =

    ((currentIndex + 1) /

    selectedFlashcards.length) * 100;









  return (


    <Layout>


      <div className="max-w-5xl mx-auto">







        {/* Header */}


        <div className="
        flex
        items-center
        gap-3
        mb-4
        ">


          <FaLayerGroup

            className="
            text-cyan-400
            text-4xl
            "

          />



          <h1 className="
          text-4xl
          font-bold
          text-white
          ">

            Flashcards

          </h1>


        </div>






        <p className="
        text-gray-400
        mb-8
        ">

          Revise important concepts before quiz.

        </p>









        {/* Progress */}



        <div className="
        w-full
        bg-slate-800
        rounded-full
        h-3
        mb-8
        ">


          <div

            className="
            bg-cyan-500
            h-3
            rounded-full
            transition-all
            "

            style={{
              width:`${progress}%`
            }}

          />


        </div>









        {/* Info Card */}



        <div className="
        bg-slate-900
        border
        border-slate-800
        rounded-2xl
        p-6
        flex
        justify-between
        items-center
        mb-8
        ">


          <div>


            <p className="text-gray-400">

              Topic

            </p>


            <h2 className="
            text-xl
            text-cyan-400
            font-bold
            ">

              {studyData.topic}

            </h2>


          </div>





          <div className="
          bg-slate-800
          px-5
          py-3
          rounded-xl
          text-white
          font-semibold
          ">


            Card {currentIndex + 1}

            {" / "}

            {selectedFlashcards.length}


          </div>




        </div>









        {/* Flashcard */}



        {
          currentCard && (


            <Flashcard

              key={currentIndex}


              question={
                currentCard.question
              }


              answer={
                currentCard.answer
              }


            />


          )
        }









        {/* Navigation */}



        <div className="
        flex
        justify-between
        flex-wrap
        gap-4
        mt-10
        ">






          <Button

            onClick={()=>navigate("/summary")}

          >

            <FaBookOpen/>

            Summary

          </Button>









          <div className="
          flex
          gap-3
          ">



            <Button


              disabled={
                currentIndex===0
              }


              onClick={()=>{

                setCurrentIndex(
                  prev=>prev-1
                );

              }}

            >

              <FaArrowLeft/>

              Previous

            </Button>








            {
              currentIndex ===
              selectedFlashcards.length-1

              ?


              (

                <Button

                  onClick={()=>navigate("/quiz")}

                >

                  <FaQuestionCircle/>

                  Start Quiz

                </Button>


              )


              :


              (

                <Button

                  onClick={()=>{

                    setCurrentIndex(
                      prev=>prev+1
                    );

                  }}

                >

                  Next

                  <FaArrowRight/>

                </Button>


              )

            }





          </div>








        </div>









        {/* Restart */}



        {
          currentIndex ===
          selectedFlashcards.length-1 &&


          (

            <div className="
            mt-8
            text-center
            ">


              <button

                onClick={()=>setCurrentIndex(0)}

                className="
                text-gray-400
                hover:text-cyan-400
                flex
                items-center
                gap-2
                mx-auto
                "

              >

                <FaRedo/>

                Review Again

              </button>


            </div>


          )

        }








      </div>


    </Layout>


  );

}



export default Flashcards;