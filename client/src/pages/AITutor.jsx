import { useState, useRef, useEffect } from "react";
import { Navigate } from "react-router-dom";

import {
  FaRobot,
  FaPaperPlane,
  FaUser,
  FaTrash,
} from "react-icons/fa";

import toast from "react-hot-toast";

import Layout from "../components/layout/Layout";
import Button from "../components/ui/Button";

import { useStudy } from "../context/StudyContext";
import { askTutor } from "../services/studyService";


function AITutor() {


  const { studyData } = useStudy();



  const storageKey =
    `tutor_${studyData.topic}`;



  const [question,setQuestion] =
    useState("");



  const [messages,setMessages] =
    useState(()=>{

      const saved =
        localStorage.getItem(storageKey);


      return saved
        ? JSON.parse(saved)
        : [];

    });



  const [loading,setLoading] =
    useState(false);



  const messagesEndRef =
    useRef(null);





  useEffect(()=>{


    localStorage.setItem(

      storageKey,

      JSON.stringify(messages)

    );


  },[messages]);







  useEffect(()=>{


    messagesEndRef.current?.scrollIntoView({

      behavior:"smooth",

    });


  },[messages,loading]);








  if(!studyData.topic){

    return (

      <Navigate
        to="/dashboard"
        replace
      />

    );

  }









  const suggestedQuestions = [

    `Explain ${studyData.topic} in simple words`,

    `What are important concepts in ${studyData.topic}?`,

    `Give real world examples of ${studyData.topic}`,

  ];









  const handleAsk = async()=>{


    if(loading)
      return;



    if(!question.trim()){


      toast.error(
        "Enter a question"
      );


      return;

    }




    const currentQuestion =
      question;



    setMessages(prev=>[

      ...prev,

      {

        sender:"user",

        text:currentQuestion,

      }

    ]);



    setQuestion("");





    try{


      setLoading(true);



      const response =
        await askTutor(

          studyData.topic,

          currentQuestion

        );




      setMessages(prev=>[

        ...prev,

        {

          sender:"ai",

          text:

          response.answer ||

          response.message ||

          "No answer generated"

        }

      ]);





    }
    catch(error){


      console.error(
        error
      );


      toast.error(
        "AI Tutor failed"
      );



      setMessages(prev=>[

        ...prev,

        {

          sender:"ai",

          text:
          "Unable to answer currently."

        }

      ]);



    }
    finally{


      setLoading(false);


    }



  };








  const clearChat = ()=>{


    setMessages([]);


    localStorage.removeItem(
      storageKey
    );


    toast.success(
      "Chat cleared"
    );


  };









  return (

    <Layout>


      <div className="max-w-5xl mx-auto">



        <div className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-8
        ">



          <div className="
          flex
          justify-between
          items-center
          ">


            <div className="
            flex
            items-center
            gap-3
            ">


              <FaRobot
                className="
                text-cyan-400
                text-3xl
                "
              />


              <h1 className="
              text-4xl
              font-bold
              text-white
              ">

                AI Tutor

              </h1>


            </div>




            {
              messages.length>0 && (

                <button

                  onClick={clearChat}

                  className="
                  flex
                  items-center
                  gap-2
                  bg-red-500
                  px-4
                  py-2
                  rounded-xl
                  text-white
                  "

                >

                  <FaTrash/>

                  Clear

                </button>

              )

            }


          </div>








          <p className="
          text-gray-400
          mt-3
          ">

            Ask questions about

            <span className="
            text-cyan-400
            font-semibold
            ml-2
            ">

              {studyData.topic}

            </span>

          </p>








          {
            messages.length===0 && (

              <div className="
              mt-6
              flex
              flex-wrap
              gap-3
              ">


                {
                  suggestedQuestions.map(
                    (item,index)=>(

                      <button

                      key={index}

                      onClick={()=>setQuestion(item)}

                      className="
                      bg-slate-800
                      text-gray-300
                      px-4
                      py-2
                      rounded-xl
                      hover:bg-cyan-500
                      "

                      >

                        {item}

                      </button>

                    )

                  )

                }


              </div>

            )

          }










          <div className="
          mt-8
          h-[450px]
          overflow-y-auto
          bg-slate-950
          rounded-2xl
          p-6
          space-y-5
          ">



          {
            messages.map(
              (msg,index)=>(


              <div

              key={index}

              className={`flex ${
                msg.sender==="user"
                ?
                "justify-end"
                :
                "justify-start"
              }`}


              >



              <div className={`

              max-w-[75%]

              px-5

              py-4

              rounded-2xl


              ${
                msg.sender==="user"

                ?

                "bg-cyan-600 text-white"

                :

                "bg-slate-800 text-gray-200"

              }

              `}>


              <div className="
              flex
              gap-2
              mb-2
              font-semibold
              ">


              {
                msg.sender==="user"

                ?

                <FaUser/>

                :

                <FaRobot className="text-cyan-400"/>

              }


              {
                msg.sender==="user"
                ?
                "You"
                :
                "AI Tutor"
              }


              </div>



              <p className="
              whitespace-pre-wrap
              leading-7
              ">

                {msg.text}

              </p>


              </div>




              </div>


              )

            )

          }








          {
            loading && (

              <p className="
              text-gray-400
              italic
              ">

              🤖 AI is thinking...

              </p>

            )

          }



          <div ref={messagesEndRef}/>



          </div>









          <div className="
          mt-6
          flex
          gap-4
          ">



          <input

          value={question}

          onChange={(e)=>
            setQuestion(e.target.value)
          }


          onKeyDown={(e)=>{

            if(e.key==="Enter")
              handleAsk();

          }}


          placeholder="Ask anything..."

          className="
          flex-1
          bg-slate-800
          border
          border-slate-700
          rounded-xl
          px-5
          py-4
          text-white
          "

          />




          <Button

          onClick={handleAsk}

          disabled={loading}

          >

            <FaPaperPlane/>

          </Button>



          </div>





        </div>



      </div>


    </Layout>

  );

}



export default AITutor;