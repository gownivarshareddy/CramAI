import { createContext, useContext, useState } from "react";

const StudyContext = createContext();

export function StudyProvider({ children }) {
  const [studyData, setStudyData] = useState({
    topic: "",
    difficulty: "Easy",
    questions: 10,

    summary: [],
    keyConcepts: [],
    flashcards: [],
    quiz: [],
  });

  const [loading, setLoading] = useState(false);

  return (
    <StudyContext.Provider
      value={{
        studyData,
        setStudyData,
        loading,
        setLoading,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  return useContext(StudyContext);
}