"use client";

import { useEffect, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";

type Question = { prompt: string; choices: string[]; answer: number; explanation: string };

export default function QuizClient({ courseSlug, questions }: { courseSlug: string; questions: Question[] }) {
  const [answers, setAnswers] = useState<Array<number | undefined>>(() => Array(questions.length).fill(undefined));
  const finished = answers.every((answer) => answer !== undefined);
  const score = answers.reduce<number>((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0);

  useEffect(() => {
    if (finished) localStorage.setItem(`masar-quiz-${courseSlug}`, String(Math.round((score / questions.length) * 100)));
  }, [courseSlug, finished, questions.length, score]);

  function choose(questionIndex: number, choiceIndex: number) {
    if (answers[questionIndex] !== undefined) return;
    setAnswers((current) => current.map((answer, index) => index === questionIndex ? choiceIndex : answer));
  }

  function reset() {
    setAnswers(Array(questions.length).fill(undefined));
    localStorage.removeItem(`masar-quiz-${courseSlug}`);
  }

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    return <section className="quiz-result" aria-live="polite"><div className="result-score">{percent}<small>%</small></div><p className="eyebrow">تم الاختبار</p><h2>{score === questions.length ? "إجابات ممتازة!" : "خطوة أخرى نحو الإتقان"}</h2><p>أجبت إجابة صحيحة عن {score} من أصل {questions.length} أسئلة.</p><button className="button button-dark" type="button" onClick={reset}><RotateCcw size={16} /> أعد الاختبار</button></section>;
  }

  return <div className="quiz-questions">{questions.map((question, index) => <section className="quiz-question" key={question.prompt}><div className="question-top"><span>السؤال {index + 1} من {questions.length}</span><span className="question-dot">{answers[index] !== undefined ? <Check size={15} /> : `0${index + 1}`}</span></div><h2>{question.prompt}</h2><div className="answer-list" role="group" aria-label={question.prompt}>{question.choices.map((choice, choiceIndex) => { const selected = answers[index] === choiceIndex; const revealed = answers[index] !== undefined; const state = revealed && choiceIndex === question.answer ? "correct" : selected ? "incorrect" : ""; return <button className={`answer-option ${state}`} key={choice} type="button" onClick={() => choose(index, choiceIndex)} disabled={revealed}>{choice}<span>{state === "correct" ? <Check size={17} /> : state === "incorrect" ? <X size={17} /> : ""}</span></button>; })}</div>{answers[index] !== undefined && <p className={`answer-feedback ${answers[index] === question.answer ? "feedback-correct" : "feedback-wrong"}`} role="status">{answers[index] === question.answer ? "صحيح! " : "ليس تماماً. "}{question.explanation}</p>}</section>)}</div>;
}