import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock3, Play, Sparkles } from "lucide-react";
import { courses, getCourse } from "@/lib/courses";

export const instant = false;

export function generateStaticParams() { return courses.map((course) => ({ slug: course.slug })); }

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  return <main className="page-wrap detail-page"><Link className="back-link" href="/courses"><ArrowLeft size={16} /> كل المسارات</Link><section className="course-hero"><div className={`course-mark detail-mark mark-${course.color}`}>{course.mark}</div><div className="course-hero-copy"><span className="eyebrow">{course.category} <span className="eyebrow-divider">/</span> {course.level}</span><h1>{course.title}</h1><p className="course-lead">{course.description}</p><div className="detail-facts"><span><Play size={16} /> {course.lessons.length} دروس</span><span><Clock3 size={16} /> {course.duration}</span><span><Sparkles size={16} /> اختبار ختامي</span></div><Link className="button button-primary" href={`/lessons/${course.lessons[0].slug}`}>ابدأ التعلّم <ArrowLeft size={17} /></Link></div><div className="course-hero-decoration" aria-hidden="true"><div className="decoration-ring ring-one" /><div className="decoration-ring ring-two" /><span>{course.mark}</span></div></section>
    <section className="curriculum-section"><div className="curriculum-heading"><div><span className="eyebrow">خريطة الطريق</span><h2>محتوى المسار</h2></div><span>{course.lessons.length} دروس · اختبار واحد</span></div><div className="lesson-list">{course.lessons.map((lesson, index) => <Link className="lesson-row" href={`/lessons/${lesson.slug}`} key={lesson.slug}><span className="lesson-index">{String(index + 1).padStart(2, "0")}</span><span className="lesson-row-title"><b>{lesson.title}</b><small>{lesson.summary}</small></span><span className="lesson-duration"><Clock3 size={14} />{lesson.duration}</span><span className="lesson-play"><Play size={15} /></span></Link>)}<Link className="lesson-row quiz-row" href={`/quizzes/${course.slug}`}><span className="lesson-index quiz-index"><Check size={16} /></span><span className="lesson-row-title"><b>اختبر معلوماتك</b><small>أسئلة قصيرة مع توضيح فوري للإجابات</small></span><span className="lesson-duration">اختبار</span><span className="lesson-play"><ArrowLeft size={15} /></span></Link></div></section>
  </main>;
}