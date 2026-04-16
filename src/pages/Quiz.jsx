import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useFetch } from "../hooks/useFetch";
import Test from "../components/Test";

function Quiz() {
  const { title } = useParams();

  const { data, isPending, error } = useFetch("/data/db.json");

  const quiz = data?.quizzes.find((q) => q.title === title);

  useEffect(() => {
    document.title = "Quiz " + title;
  }, [title]);

  return (
    <section className="quiz-container container">
      {isPending && <h3>Loading...</h3>}
      {error && <h3>{error}</h3>}

      {quiz && <Test quizes={quiz} />}
    </section>
  );
}

export default Quiz;
