import { useState } from "react";
import questions from "./data/questions.js";
import Start from "./components/Start.jsx";
import Quiz from "./components/Quiz.jsx";
import Result from "./components/Result.jsx";

export default function App() {
  const [screen, setScreen] = useState("start"); // start | quiz | result
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    setScore(0);
    setScreen("quiz");
  };

  const finishQuiz = (finalScore) => {
    setScore(finalScore);
    setScreen("result");
  };

  return (
    <main className="app">
      {screen === "start" && <Start total={questions.length} onStart={startQuiz} />}
      {screen === "quiz" && <Quiz questions={questions} onFinish={finishQuiz} />}
      {screen === "result" && (
        <Result score={score} total={questions.length} onRestart={startQuiz} />
      )}
    </main>
  );
}
