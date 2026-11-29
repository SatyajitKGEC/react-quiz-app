export default function Result({ score, total, onRestart }) {
  const percent = Math.round((score / total) * 100);
  const message =
    percent === 100
      ? "Perfect score!"
      : percent >= 60
      ? "Good job. Keep practising."
      : "Review the basics and try again.";

  return (
    <section className="card">
      <h1>Quiz complete</h1>
      <p className="big">
        {score} / {total}
      </p>
      <p className="muted">
        {percent}% correct. {message}
      </p>
      <button className="btn" onClick={onRestart}>
        Try again
      </button>
    </section>
  );
}
