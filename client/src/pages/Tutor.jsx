
import { useState, useRef, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { askTutor } from "../services/studyService";
import toast from "react-hot-toast";
import { FaRobot, FaUser, FaTrash } from "react-icons/fa";

function Tutor() {
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleAsk = async () => {
    const cleanTopic = topic.trim();
    const cleanQuestion = question.trim();

    if (!cleanQuestion) {
      toast.error("Enter your question");
      return;
    }

    if (loading) {
      return;
    }

    const userMessage = {
      sender: "user",
      text: cleanQuestion,
    };

    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");

    try {
      setLoading(true);

      const data = await askTutor(
        cleanTopic || "General",
        cleanQuestion
      );

      console.log("TUTOR RESPONSE:", data);

      if (!data || !data.success) {
        throw new Error(
          data?.message || "AI failed to answer"
        );
      }

      const aiMessage = {
        sender: "ai",
        text:
          data.answer ||
          "I could not generate an answer.",
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);
    } catch (error) {
      console.error(
        "AI TUTOR ERROR:",
        error
      );

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "AI failed to answer"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      handleAsk();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setQuestion("");
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white">
              AI Tutor
            </h1>

            <p className="text-gray-400 mt-2">
              Ask questions about any topic and get
              simple explanations from AI.
            </p>
          </div>

          {messages.length > 0 && (
            <button
              onClick={clearChat}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-gray-300 px-4 py-3 rounded-xl"
            >
              <FaTrash />
              Clear
            </button>
          )}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">

          <label className="text-gray-300 text-sm">
            Topic
            <span className="text-gray-500 ml-2">
              (Optional)
            </span>
          </label>

          <input
            type="text"
            value={topic}
            onChange={(event) =>
              setTopic(event.target.value)
            }
            placeholder="Example: DBMS, Java, Python, Aptitude..."
            className="w-full mt-2 p-4 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-cyan-400"
          />

          <p className="text-gray-500 text-sm mt-2">
            You can leave this empty and ask about any topic.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

          <div className="h-[500px] overflow-y-auto pr-2">

            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center">

                <FaRobot className="text-cyan-400 text-5xl mb-5" />

                <h2 className="text-2xl font-bold text-white">
                  Ask your AI Tutor
                </h2>

                <p className="text-gray-400 mt-2 max-w-md">
                  Ask anything. You don't need to enter a
                  topic first.
                </p>

                <div className="mt-6 space-y-2 text-gray-500 text-sm">
                  <p>Example: Explain normalization in DBMS</p>
                  <p>Example: What is inheritance in Java?</p>
                  <p>Example: Solve 25% of 240</p>
                </div>

              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex mb-6 ${
                  message.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`max-w-2xl rounded-2xl px-5 py-4 ${
                    message.sender === "user"
                      ? "bg-cyan-500 text-white"
                      : "bg-slate-800 text-gray-200"
                  }`}
                >

                  <div className="flex items-center gap-2 mb-3">

                    {message.sender === "user" ? (
                      <FaUser />
                    ) : (
                      <FaRobot className="text-cyan-400" />
                    )}

                    <span className="font-bold">
                      {message.sender === "user"
                        ? "You"
                        : "AI Tutor"}
                    </span>

                  </div>

                  <p className="whitespace-pre-wrap leading-relaxed">
                    {message.text}
                  </p>

                </div>

              </div>
            ))}

            {loading && (
              <div className="flex justify-start mb-6">

                <div className="bg-slate-800 text-cyan-400 rounded-2xl px-5 py-4">
                  AI is thinking...
                </div>

              </div>
            )}

            <div ref={bottomRef}></div>

          </div>

          <div className="flex gap-4 mt-6">

            <input
              type="text"
              value={question}
              onChange={(event) =>
                setQuestion(event.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder="Ask anything..."
              disabled={loading}
              className="flex-1 p-4 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-cyan-400 disabled:opacity-50"
            />

            <button
              onClick={handleAsk}
              disabled={loading || !question.trim()}
              className="bg-cyan-500 hover:bg-cyan-600 disabled:bg-slate-700 disabled:cursor-not-allowed px-8 rounded-xl text-white font-semibold"
            >
              {loading ? "Thinking..." : "Ask"}
            </button>

          </div>

        </div>

      </div>
    </Layout>
  );
}

export default Tutor;
