import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, Clock3, Play, Terminal } from "lucide-react";
import LessonActions from "@/components/lesson-actions";
import { courses, getLesson } from "@/lib/courses";

export const instant = false;

export function generateStaticParams() { return courses.flatMap((course) => course.lessons.map((lesson) => ({ slug: lesson.slug }))); }

export default async function LessonPage({ params }: PageProps<"/lessons/[slug]">) {
  const { slug } = await params;
  const result = getLesson(slug);
  if (!result) notFound();
  const { course, lesson } = result;
  const index = course.lessons.findIndex((item) => item.slug === lesson.slug);
  const nextLesson = course.lessons[index + 1];
  return <main className="lesson-page page-wrap"><div className="lesson-breadcrumb"><Link href={`/courses/${course.slug}`}>{course.title}</Link><span>/</span><span>{lesson.title}</span></div><div className="lesson-layout"><article className="lesson-main"><div className="lesson-title-block"><span className="eyebrow">الدرس {String(index + 1).padStart(2, "0")} من {String(course.lessons.length).padStart(2, "0")} <span className="eyebrow-divider">·</span> <Clock3 size={14} /> {lesson.duration}</span><h1>{lesson.title}</h1><p>{lesson.summary}</p></div><div className="video-placeholder" role="img" aria-label="مساحة مخصصة لفيديو الدرس"><span className="video-play" aria-hidden="true"><Play size={27} fill="currentColor" /></span><span className="video-caption">مشغل الفيديو قيد الإعداد</span><span className="video-grid" aria-hidden="true" /></div><section className="lesson-explanation"><h2><BookOpen size={20} /> الفكرة الأساسية</h2><p>{lesson.summary} جرّب كتابة المثال بنفسك، ثم غيّر القيم لتلاحظ كيف يتغيّر الناتج. التعلّم بالممارسة يرسّخ الفكرة أسرع من القراءة وحدها.</p><div className="code-block"><div className="code-block-head"><span><Terminal size={15} /> مثال تطبيقي</span><span>{course.category}</span></div><pre dir="ltr"><code>{lesson.code}</code></pre></div><div className="tip-box"><CheckCircle2 size={19} /><p><b>تلميح:</b> لا تحتاج إلى حفظ كل شيء من أول مرة. ركّز على فهم الفكرة ثم ارجع إلى المثال عند الحاجة.</p></div></section><div className="lesson-bottom-actions"><LessonActions lessonSlug={lesson.slug} courseSlug={course.slug} />{nextLesson && <Link className="text-link" href={`/lessons/${nextLesson.slug}`}>الدرس التالي <ArrowLeft size={16} /></Link>}{!nextLesson && <Link className="text-link" href={`/quizzes/${course.slug}`}>انتقل للاختبار <ArrowLeft size={16} /></Link>}</div></article><aside className="lesson-sidebar"><div className="sidebar-title"><span><BookOpen size={18} /> محتوى المسار</span><span>{course.lessons.length} دروس</span></div>{course.lessons.map((item, itemIndex) => <Link key={item.slug} className={`sidebar-lesson ${item.slug === slug ? "current" : ""}`} href={`/lessons/${item.slug}`}><span className="sidebar-lesson-number">{String(itemIndex + 1).padStart(2, "0")}</span><span><b>{item.title}</b><small>{item.duration}</small></span></Link>)}<Link className="sidebar-quiz-link" href={`/quizzes/${course.slug}`}>اختبار المسار <ArrowLeft size={16} /></Link></aside></div></main>;
}