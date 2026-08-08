import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaBookOpen,
  FaMagic,
  FaLayerGroup,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { useStudy } from "../../context/StudyContext";

import {
  generateStudyContent,
  saveStudySession,
} from "../../services/studyService";


import Input from "../ui/Input";
import Button from "../ui/Button";



function StudyForm(){


const navigate = useNavigate();



const {
 setStudyData,
 setLoading,
 loading
}=useStudy();




const [topic,setTopic]=useState("");

const [difficulty,setDifficulty]=useState("Easy");

const [questions,setQuestions]=useState(10);

const [flashcardsCount,setFlashcardsCount]=useState(10);






const handleSubmit=async(e)=>{


e.preventDefault();



if(loading)
return;



if(!topic.trim()){


toast.error(
"Enter study topic"
);


return;

}




try{


setLoading(true);





console.log(
"SENDING TO BACKEND:",
{

topic,

difficulty,

questions:Number(questions),

flashcardsCount:Number(flashcardsCount)

}
);





const data =
await generateStudyContent(

topic,

difficulty,

Number(questions),

Number(flashcardsCount)

);





console.log(
"BACKEND RESPONSE:",
data
);





const studyData={


topic,

difficulty,


questions:Number(questions),


flashcardsCount:Number(flashcardsCount),



summary:data.summary || [],


keyConcepts:data.keyConcepts || [],


flashcards:data.flashcards || [],


quiz:data.quiz || [],


};






setStudyData(
studyData
);






await saveStudySession(
studyData
);






toast.success(
"Study guide generated"
);




navigate("/summary");





}

catch(error){


console.error(error);


toast.error(

error.response?.data?.message ||

error.response?.data?.error ||

"Generation failed"

);


}

finally{


setLoading(false);


}


};






return (

<div
className="
mt-10
bg-slate-900
rounded-3xl
p-8
border
border-slate-800
shadow-xl
"
>



<h2
className="
text-3xl
text-white
font-bold
mb-8
flex
gap-3
items-center
"
>

<FaMagic className="text-cyan-400"/>

Generate AI Study Guide

</h2>





<form
onSubmit={handleSubmit}
className="space-y-6"
>




<div>


<label
className="
text-gray-300
"
>

<FaBookOpen className="inline mr-2"/>

Study Topic

</label>



<Input

value={topic}

onChange={(e)=>
setTopic(e.target.value)
}

placeholder="DBMS, Java, React..."

/>


</div>





<div
className="
grid
md:grid-cols-3
gap-6
"
>


<div>


<label className="text-gray-300">

Difficulty

</label>


<select

value={difficulty}

onChange={(e)=>
setDifficulty(e.target.value)
}

className="
w-full
bg-slate-800
text-white
p-3
rounded-xl
"

>

<option>Easy</option>

<option>Medium</option>

<option>Hard</option>


</select>


</div>






<div>


<label className="text-gray-300">

<FaLayerGroup className="inline mr-2"/>

Quiz Questions

</label>


<input

type="number"

min="5"

max="30"

value={questions}


onChange={(e)=>
setQuestions(
Number(e.target.value)
)
}


className="
w-full
bg-slate-800
text-white
p-3
rounded-xl
"

 />



</div>







<div>


<label className="text-gray-300">

<FaLayerGroup className="inline mr-2"/>

Flashcards

</label>


<input

type="number"

min="5"

max="30"

value={flashcardsCount}


onChange={(e)=>
setFlashcardsCount(
Number(e.target.value)
)
}


className="
w-full
bg-slate-800
text-white
p-3
rounded-xl
"

 />



</div>




</div>







<Button
disabled={loading}
type="submit"
>

{

loading

?

"Generating..."

:

"🚀 Generate Study Guide"

}


</Button>




</form>



</div>


);


}


export default StudyForm;