import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";


const StudyContext = createContext();



const createDefaultStudyData = () => ({

  sessionId: "",

  pdfName: "",

  topic: "",

  difficulty: "Easy",

  questions: 10,

  flashcardsCount: 10,


  summary: [],

  keyConcepts: [],


  importantQuestions: [],

  twoMarkQuestions: [],

  fiveMarkQuestions: [],


  flashcards: [],

  quiz: [],

});









export function StudyProvider({ children }) {



  const [studyData, setStudyDataState] = useState(() => {



    try {



      const saved =
        localStorage.getItem("studyData");



      if(saved){



        const parsed =
          JSON.parse(saved);



        return {


          ...createDefaultStudyData(),


          ...parsed,


          questions:
            Number(parsed.questions) || 10,


          flashcardsCount:
            Number(parsed.flashcardsCount) || 10,



          summary:
            Array.isArray(parsed.summary)
            ?
            parsed.summary
            :
            [],



          keyConcepts:
            Array.isArray(parsed.keyConcepts)
            ?
            parsed.keyConcepts
            :
            [],



          importantQuestions:
            Array.isArray(parsed.importantQuestions)
            ?
            parsed.importantQuestions
            :
            [],



          twoMarkQuestions:
            Array.isArray(parsed.twoMarkQuestions)
            ?
            parsed.twoMarkQuestions
            :
            [],



          fiveMarkQuestions:
            Array.isArray(parsed.fiveMarkQuestions)
            ?
            parsed.fiveMarkQuestions
            :
            [],



          flashcards:
            Array.isArray(parsed.flashcards)
            ?
            parsed.flashcards
            :
            [],



          quiz:
            Array.isArray(parsed.quiz)
            ?
            parsed.quiz
            :
            [],



        };


      }




      return createDefaultStudyData();



    }

    catch(error){


      console.log(
        "Study restore error:",
        error
      );


      return createDefaultStudyData();


    }



  });










  const [loading,setLoading] =
    useState(false);









  const setStudyData = (newData)=>{


    setStudyDataState(previous=>{


      const updated = {


        ...previous,


        ...newData,



        questions:

          Number(

            newData.questions ??
            previous.questions

          ) || 10,



        flashcardsCount:

          Number(

            newData.flashcardsCount ??
            previous.flashcardsCount

          ) || 10,





        summary:

          Array.isArray(

            newData.summary ??
            previous.summary

          )

          ?

          (

            newData.summary ??
            previous.summary

          )

          :

          [],






        keyConcepts:

          Array.isArray(

            newData.keyConcepts ??
            previous.keyConcepts

          )

          ?

          (

            newData.keyConcepts ??
            previous.keyConcepts

          )

          :

          [],






        importantQuestions:

          Array.isArray(

            newData.importantQuestions ??
            previous.importantQuestions

          )

          ?

          (

            newData.importantQuestions ??
            previous.importantQuestions

          )

          :

          [],






        twoMarkQuestions:

          Array.isArray(

            newData.twoMarkQuestions ??
            previous.twoMarkQuestions

          )

          ?

          (

            newData.twoMarkQuestions ??
            previous.twoMarkQuestions

          )

          :

          [],






        fiveMarkQuestions:

          Array.isArray(

            newData.fiveMarkQuestions ??
            previous.fiveMarkQuestions

          )

          ?

          (

            newData.fiveMarkQuestions ??
            previous.fiveMarkQuestions

          )

          :

          [],







        flashcards:

          Array.isArray(

            newData.flashcards ??
            previous.flashcards

          )

          ?

          (

            newData.flashcards ??
            previous.flashcards

          )

          :

          [],






        quiz:

          Array.isArray(

            newData.quiz ??
            previous.quiz

          )

          ?

          (

            newData.quiz ??
            previous.quiz

          )

          :

          [],



      };




      console.log(
        "UPDATED STUDY DATA:",
        updated
      );



      return updated;



    });



  };









  useEffect(()=>{


    if(studyData.topic){


      localStorage.setItem(

        "studyData",

        JSON.stringify(studyData)

      );


    }


  },[studyData]);









  const clearStudyData = ()=>{


    localStorage.removeItem(
      "studyData"
    );


    setStudyDataState(
      createDefaultStudyData()
    );


  };









  return (


    <StudyContext.Provider


      value={{


        studyData,


        setStudyData,


        loading,


        setLoading,


        clearStudyData,


      }}



    >


      {children}



    </StudyContext.Provider>



  );

}










export function useStudy(){



  const context =
    useContext(
      StudyContext
    );



  if(!context){


    throw new Error(
      "useStudy must be used inside StudyProvider"
    );


  }



  return context;



}