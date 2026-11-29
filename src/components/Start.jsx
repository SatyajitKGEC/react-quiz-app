export default function Start({ total, onStart }) {
  return (
    <section className="card">
      <h1>React Quiz</h1>
      <p className="muted">
        Test what you know about React. {total} questions, one try each.
      </p>
      <button className="btn" onClick={onStart}>
        Start quiz
      </button>
    </section>
  );
}
