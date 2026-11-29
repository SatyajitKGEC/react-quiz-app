import { useState } from "react";

export default function Quiz({ questions, onFinish }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const q = questions[current];
  const answered = selected !== null;
  const isLast = current === questions.length - 1;
  const progress = ((current + (answered ? 1 : 0)) / questions.length) * 100;

  const choose = (index) => {
    if (answered) return;
    setSelected(index);
    if (index === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (isLast) {
      onFinish(score);
    } else {
      setCurrent(current + 1);
      setSelected(null);
    }
  };

  const optionClass = (index) => {
    if (!answered) return "option";
    if (index === q.answer) return "option correct";
    if (index === selected) return "option wrong";
    return "option dim";
  };

  return (
    <section className="card">
      <div className="progress" aria-hidden="true">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <p className="muted">
        Question {current + 1} of {questions.length}
      </p>
      <h2>{q.question}</h2>

      <div className="options">
        {q.options.map((opt, i) => (
          <button
            key={opt}
            className={optionClass(i)}
            onClick={() => choose(i)}
            disabled={answered}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="footer">
        <span className="muted">Score: {score}</span>
        {answered && (
          <button className="btn" onClick={next}>
            {isLast ? "See result" : "Next question"}
          </button>
        )}
      </div>
    </section>
  );
}
