import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import QuizClient from "@/components/quiz-client";
import { courses } from "@/lib/courses";

const questions = [
  { prompt: "ما الفائدة الأساسية من كتابة HTML دلالي؟", choices: ["يجعل الصفحة أسرع تلقائياً", "يوضح معنى المحتوى للمتصفح وأدوات الوصول", "يضيف ألواناً للصفحة"], answer: 1, explanation: "العناصر الدلالية تصف وظيفة المحتوى، وهذا يحسّن الفهم وإمكانية الوصول." },
  { prompt: "أي خيار يجعل التخطيط مرناً بين أحجام الشاشات؟", choices: ["تصميم متجاوب", "عنصر ثابت العرض دائماً", "تكبير الصور فقط"], answer: 0, explanation: "التصميم المتجاوب يكيّف التخطيط بحسب مساحة الشاشة." },
  { prompt: "متى نستخدم الدالة في JavaScript؟", choices: ["لتجميع مهمة قابلة لإعادة الاستخدام", "لتغيير لون ملف CSS", "لحذف عناصر HTML من الملف"], answer: 0, explanation: "الدوال تجمع خطوات مهمة واحدة ويمكن استدعاؤها كلما احتجناها." },
  { prompt: "في React، ما الذي يجعل الواجهة تتحدث عند تغيّر قيمة؟", choices: ["اسم المكوّن", "الحالة State", "اسم الملف"], answer: 1, explanation: "تغيير الحالة يطلب من React إعادة عرض الجزء المتأثر من الواجهة." },
];

export const instant = false;

export function generateStaticParams() { return courses.map((course) => ({ slug: course.slug })); }

export default async function QuizPage({ params }: PageProps<"/quizzes/[slug]">) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  if (!course) notFound();
  return <main className="quiz-page page-wrap"><Link className="back-link" href={`/courses/${course.slug}`}><ArrowLeft size={16} /> العودة إلى المسار</Link><div className="quiz-intro"><span className="quiz-icon"><CheckCircle2 size={22} /></span><span className="eyebrow">اختبار ختامي · {course.category}</span><h1>مراجعة سريعة</h1><p>٤ أسئلة قصيرة تساعدك تثبّت المفاهيم. اختر إجابتك وستعرف النتيجة فوراً.</p></div><QuizClient courseSlug={course.slug} questions={questions} /></main>;
}