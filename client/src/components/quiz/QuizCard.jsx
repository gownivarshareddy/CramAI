import {
  FaQuestionCircle,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

import Button from "../ui/Button";



function QuizCard({

  question,
  options = [],
  correctAnswer,
  selectedAnswer,
  answered,
  onSelect,

}) {





  const handleSubmit = () => {


    if(!selectedAnswer)
      return;


    onSelect(selectedAnswer);


  };









  return (


    <div className="
    bg-slate-900
    border
    border-slate-800
    rounded-3xl
    p-8
    ">







      {/* Question */}


      <div className="
      flex
      items-center
      gap-3
      mb-8
      ">


        <FaQuestionCircle

          className="
          text-cyan-400
          text-3xl
          "

        />



        <h2 className="
        text-2xl
        font-bold
        text-white
        ">

          {question}

        </h2>


      </div>









      {/* Options */}


      <div className="
      space-y-4
      ">


        {
          options.map(

            (option,index)=>{


              let style =
              `
              border-slate-700
              bg-slate-800
              text-gray-300
              `;





              // Selected option before submit

              if(
                selectedAnswer === option &&
                !answered
              ){

                style =
                `
                border-cyan-400
                bg-cyan-500/20
                text-white
                `;

              }








              // After answer


              if(answered){


                if(option === correctAnswer){


                  style =
                  `
                  border-green-400
                  bg-green-500/20
                  text-green-300
                  `;


                }


                else if(

                  option === selectedAnswer &&
                  option !== correctAnswer

                ){


                  style =
                  `
                  border-red-400
                  bg-red-500/20
                  text-red-300
                  `;


                }


              }








              return(


                <button

                  key={index}


                  disabled={answered}


                  onClick={()=>{

                    if(!answered){

                      onSelect(option);

                    }

                  }}


                  className={`
                  
                  w-full
                  text-left
                  px-6
                  py-4
                  rounded-xl
                  border
                  transition
                  ${style}

                  `}


                >


                  {option}


                </button>


              );


            }

          )

        }


      </div>









      {/* Submit */}



      {
        !answered && (


          <div className="mt-8">


            <Button

              onClick={handleSubmit}

            >


              Submit Answer


            </Button>


          </div>


        )

      }









      {/* Result */}



      {
        answered && (


          <div className="
          mt-8
          bg-slate-800
          rounded-xl
          p-5
          ">


            {

              selectedAnswer === correctAnswer


              ?


              (

                <div className="
                flex
                items-center
                gap-3
                text-green-400
                font-bold
                ">


                  <FaCheckCircle/>


                  Correct Answer!


                </div>


              )


              :


              (

                <div className="
                flex
                items-center
                gap-3
                text-red-400
                font-bold
                ">


                  <FaTimesCircle/>


                  Wrong Answer


                </div>


              )

            }








            <p className="
            text-gray-300
            mt-4
            ">


              Correct Answer:


              <span className="
              text-green-400
              ml-2
              font-semibold
              ">


                {correctAnswer}


              </span>


            </p>



          </div>


        )

      }







    </div>


  );

}



export default QuizCard;