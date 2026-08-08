import { useState } from "react";

import {
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";


function Flashcard({
  question,
  answer
}){


  const [showAnswer,setShowAnswer] =
    useState(false);



  return(


    <div
      className="
      bg-slate-900
      border
      border-slate-800
      rounded-3xl
      p-8
      "
    >



      <h2
        className="
        text-xl
        font-bold
        text-cyan-400
        mb-5
        "
      >

        Question

      </h2>




      <p
        className="
        text-white
        text-lg
        leading-7
        "
      >

        {question}

      </p>





      <button

        onClick={()=>
          setShowAnswer(!showAnswer)
        }

        className="
        mt-6
        bg-cyan-500
        hover:bg-cyan-600
        text-white
        px-5
        py-3
        rounded-xl
        flex
        items-center
        gap-2
        "

      >


        {
          showAnswer
          ?
          <>

          <FaEyeSlash/>

          Hide Answer

          </>

          :

          <>

          <FaEye/>

          Show Answer

          </>
        }


      </button>







      {
        showAnswer &&

        <div
          className="
          mt-6
          bg-slate-800
          rounded-xl
          p-5
          "
        >

          <h3
            className="
            text-green-400
            font-bold
            mb-2
            "
          >

            Answer

          </h3>


          <p
            className="
            text-gray-300
            leading-7
            "
          >

            {answer}

          </p>


        </div>


      }




    </div>


  );


}


export default Flashcard;