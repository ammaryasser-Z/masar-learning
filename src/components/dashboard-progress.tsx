"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, CirclePlay, Flame, Trophy } from "lucide-react";
import { courses } from "@/lib/courses";

export default function DashboardProgress() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [quizScores, setQuizScores] = useState<Record<string, number>>({});

  useEffect(() => {
    function syncProgress() {
      setCompleted(JSON.parse(localStorage.getItem("masar-completed") || "[]") as string[]);
      const scores: Record<string, number> = {};
      for (const course of courses) {
        const score = localStorage.getItem(`masar-quiz-${course.slug}`);
        if (score !== null) scores[course.slug] = Number(score);
      }
      setQuizScores(scores);
    }
    syncProgress();
    window.addEventListener("masar-progress", syncProgress);
    window.addEventListener("storage", syncProgress);
    return () => {
      window.removeEventListener("masar-progress", syncProgress);
      window.removeEventListener("storage", syncProgress);
    };
  }, []);

  const totalLessons = courses.reduce((total, course) => total + course.lessons.length, 0);
  const percentage = Math.round((completed.length / totalLessons) * 100);
  const currentCourse = courses.find((course) => course.lessons.some((lesson) => !completed.includes(lesson.slug))) || courses[0];
  const nextLesson = currentCourse.lessons.find((lesson) => !completed.includes(lesson.slug)) || currentCourse.lessons[0];

  return <><section className="dashboard-welcome"><div><span className="eyebrow">مساحة تعلّمك</span><h1>أهلاً بك في مسارك <span>✳</span></h1><p>كل جلسة قصيرة تترك أثراً. إليك أين وصلت.</p></div><Link className="button button-primary" href={`/lessons/${nextLesson.slug}`}><CirclePlay size={17} /> تابع التعلّم</Link></section><section className="dashboard-stats"><article><span className="dash-stat-icon stat-mint"><Check size={18} /></span><span><small>دروس مكتملة</small><b>{completed.length} <small>من {totalLessons}</small></b></span></article><article><span className="dash-stat-icon stat-coral"><Trophy size={18} /></span><span><small>نسبة التقدّم</small><b>{percentage}%</b></span></article><article><span className="dash-stat-icon stat-sun"><Flame size={18} /></span><span><small>الاختبارات المنجزة</small><b>{Object.keys(quizScores).length} <small>اختبارات</small></b></span></article></section><section className="dashboard-section"><div className="dashboard-section-heading"><div><span className="eyebrow">خطوتك التالية</span><h2>مساراتك</h2></div><Link className="text-link" href="/courses">استكشف المسارات <ArrowLeft size={16} /></Link></div><div className="dashboard-course-list">{courses.map((course) => { const doneCount = course.lessons.filter((lesson) => completed.includes(lesson.slug)).length; const coursePercent = Math.round((doneCount / course.lessons.length) * 100); const next = course.lessons.find((lesson) => !completed.includes(lesson.slug)) || course.lessons[0]; return <article className="dashboard-course-row" key={course.slug}><div className={`course-mark small-mark mark-${course.color}`}>{course.mark}</div><div className="dash-course-info"><div className="dash-course-title"><div><h3>{course.title}</h3><span>{doneCount} من {course.lessons.length} دروس</span></div><span className="dash-percent">{coursePercent}%</span></div><div className="progress-track" role="progressbar" aria-label={`تقدم ${course.title}`} aria-valuenow={coursePercent} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${coursePercent}%` }} /></div></div><Link className="round-link" href={`/lessons/${next.slug}`} aria-label={`تابع ${course.title}`}><ArrowLeft size={17} /></Link></article>; })}</div></section><section className="dashboard-section quiz-scores"><div className="dashboard-section-heading"><div><span className="eyebrow">نتائجك</span><h2>الاختبارات</h2></div></div><div className="score-list">{courses.map((course) => <div className="score-row" key={course.slug}><span>{course.title}</span>{quizScores[course.slug] !== undefined ? <b>{quizScores[course.slug]}%</b> : <Link href={`/quizzes/${course.slug}`}>ابدأ الاختبار <ArrowLeft size={14} /></Link>}</div>)}</div></section></>;
}