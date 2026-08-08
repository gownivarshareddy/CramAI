import { useNavigate } from "react-router-dom";

function RecentSessions({ sessions = [] }) {

const navigate = useNavigate();

const getBadge = (percentage) => {

if (percentage >= 90)
return {
text: "Excellent",
color: "bg-green-500",
};

if (percentage >= 70)
return {
text: "Good",
color: "bg-blue-500",
};

if (percentage >= 50)
return {
text: "Average",
color: "bg-yellow-500",
};

return {
text: "Needs Improvement",
color: "bg-red-500",
};

};

return (

<div className="
bg-slate-900
rounded-2xl
p-8
shadow-lg
">

<h2 className="
text-2xl
font-bold
text-white
mb-6
">

Recent Study Sessions

</h2>

{sessions.length === 0 ? (

<p className="text-gray-400">

No study sessions found.

</p>

) : (

<div className="space-y-4">

{sessions.map((session) => {

const percentage =
Number(session.percentage ?? 0);

const badge =
getBadge(percentage);

const sessionId =
session.id || session._id;

return (

<div
key={sessionId}
className="
bg-slate-800
rounded-xl
p-5
flex
justify-between
items-center
hover:bg-slate-700
transition
"
>

<div>

<h3 className="
text-lg
font-bold
text-white
">

{session.topic}

</h3>

<p className="
text-gray-400
text-sm
mt-1
">

{session.pdfName || "Study Session"}

</p>

<p className="
text-gray-500
text-xs
mt-1
">

{new Date(
session.date || session.createdAt
).toLocaleDateString()}

</p>

<span
className={`${badge.color}
inline-block
mt-3
px-3
py-1
rounded-full
text-xs
font-semibold
text-white`}

>

{badge.text}

</span>

</div>

<div className="
text-right
">

<p className="
text-cyan-400
text-3xl
font-bold
">

{percentage}%

</p>

<p className="
text-gray-300
mb-4
">

Score

</p>

<button
onClick={() =>
navigate(`/study-session/${sessionId}`)
}
className="
bg-cyan-500
hover:bg-cyan-600
text-white
px-4
py-2
rounded-lg
font-semibold
"

>

Open Session

</button>

</div>

</div>

);

})}

</div>

)}

</div>

);

}

export default RecentSessions;
