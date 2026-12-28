export type Lesson = {
  slug: string;
  title: string;
  duration: string;
  summary: string;
  code: string;
};

export type Course = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  level: "مبتدئ" | "متوسط";
  category: string;
  duration: string;
  lessons: Lesson[];
  color: string;
  mark: string;
};

export const courses: Course[] = [
  {
    slug: "html",
    title: "أساسيات HTML",
    subtitle: "ابنِ هيكل صفحات الويب بثقة",
    description: "ابدأ من الوسوم والعناصر، وتعلّم كيف تصنع صفحات واضحة ودلالية يسهل على الجميع استخدامها.",
    level: "مبتدئ",
    category: "HTML",
    duration: "٣ ساعات",
    color: "coral",
    mark: "H",
    lessons: [
      { slug: "html-1", title: "كيف تعمل صفحات الويب؟", duration: "٨ دقائق", summary: "نظرة سريعة على المتصفح وملفات HTML ودور كل منها.", code: "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <title>صفحتي الأولى</title>\n  </head>\n</html>" },
      { slug: "html-2", title: "العناوين والنصوص", duration: "١٢ دقيقة", summary: "استخدم العناوين والفقرات لبناء محتوى مرتب وسهل القراءة.", code: "<main>\n  <h1>مرحباً بالعالم</h1>\n  <p>هذه أول صفحة أبنيها بنفسي.</p>\n</main>" },
      { slug: "html-3", title: "الروابط والصور", duration: "١٥ دقيقة", summary: "أضف روابط مفيدة وصوراً مع أوصاف بديلة مناسبة.", code: "<a href=\"/courses\">استكشف الدروس</a>\n<img src=\"garden.jpg\" alt=\"حديقة خضراء\" />" },
      { slug: "html-4", title: "النماذج وإمكانية الوصول", duration: "١٨ دقيقة", summary: "أنشئ نموذجاً بسيطاً بعناصر واضحة وتسميات مفهومة.", code: "<label for=\"email\">البريد الإلكتروني</label>\n<input id=\"email\" type=\"email\" required />" },
    ],
  },
  {
    slug: "css",
    title: "تصميم الويب مع CSS",
    subtitle: "حوّل الهيكل إلى تجربة جميلة",
    description: "نسّق صفحاتك، اختر الألوان والخطوط، وابنِ تخطيطات مرنة تعمل على الهاتف والحاسوب.",
    level: "مبتدئ",
    category: "CSS",
    duration: "٤ ساعات",
    color: "mint",
    mark: "C",
    lessons: [
      { slug: "css-1", title: "ربط CSS بصفحتك", duration: "٩ دقائق", summary: "اكتب أول قاعدة تنسيق وتعرّف على المحددات.", code: "body {\n  color: #23332f;\n  background: #f7f8f3;\n  font-family: sans-serif;\n}" },
      { slug: "css-2", title: "الألوان والمسافات", duration: "١٣ دقيقة", summary: "استخدم نظام الصندوق والمسافات لصنع واجهة مريحة.", code: ".card {\n  padding: 1.5rem;\n  border: 1px solid #dfe5df;\n  border-radius: 8px;\n}" },
      { slug: "css-3", title: "تخطيط Flexbox", duration: "١٦ دقيقة", summary: "رتّب العناصر بمحاذاة مرنة دون حيل معقدة.", code: ".toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n}" },
      { slug: "css-4", title: "تصميم متجاوب", duration: "٢٠ دقيقة", summary: "كيّف تخطيطك مع الشاشات المختلفة باستخدام نقاط التوقف.", code: "@media (max-width: 640px) {\n  .grid {\n    grid-template-columns: 1fr;\n  }\n}" },
    ],
  },
  {
    slug: "javascript",
    title: "JavaScript من الصفر",
    subtitle: "أضف التفاعل والذكاء لصفحاتك",
    description: "تعلّم أساسيات لغة الويب، من المتغيرات والدوال إلى التعامل مع الأحداث والبيانات.",
    level: "مبتدئ",
    category: "JavaScript",
    duration: "٦ ساعات",
    color: "sun",
    mark: "JS",
    lessons: [
      { slug: "javascript-1", title: "المتغيرات وأنواع البيانات", duration: "١١ دقيقة", summary: "خزّن البيانات في متغيرات واختر أسماء تعبّر عنها.", code: "const learner = {\n  name: \"سارة\",\n  lessonsCompleted: 3,\n};" },
      { slug: "javascript-2", title: "الشروط والتكرار", duration: "١٥ دقيقة", summary: "اكتب منطقاً يتخذ قرارات ويكرر المهام بكفاءة.", code: "if (score >= 70) {\n  console.log(\"أحسنت!\");\n} else {\n  console.log(\"حاول مرة أخرى\");\n}" },
      { slug: "javascript-3", title: "الدوال", duration: "١٨ دقيقة", summary: "قسّم برنامجك إلى مهام صغيرة يمكن إعادة استخدامها.", code: "function greet(name) {\n  return `أهلاً ${name}`;\n}\n\nconsole.log(greet(\"ليلى\"));" },
      { slug: "javascript-4", title: "التعامل مع الأحداث", duration: "٢٢ دقيقة", summary: "استجب لنقر المستخدم وغيّر محتوى الصفحة.", code: "const button = document.querySelector(\"button\");\nbutton.addEventListener(\"click\", () => {\n  document.body.classList.toggle(\"ready\");\n});" },
    ],
  },
  {
    slug: "react",
    title: "واجهات تفاعلية مع React",
    subtitle: "ابنِ تطبيقات صغيرة قابلة للتوسع",
    description: "تعرّف على المكوّنات والحالة، واجمعها لبناء واجهات تفاعلية بأسلوب حديث.",
    level: "متوسط",
    category: "React",
    duration: "٥ ساعات",
    color: "sky",
    mark: "R",
    lessons: [
      { slug: "react-1", title: "التفكير بالمكوّنات", duration: "١٢ دقيقة", summary: "حوّل واجهتك إلى أجزاء صغيرة مستقلة وقابلة لإعادة الاستخدام.", code: "function Welcome() {\n  return <h1>أهلاً بك في مسارك</h1>;\n}\n\nexport default Welcome;" },
      { slug: "react-2", title: "الخصائص Props", duration: "١٤ دقيقة", summary: "مرّر البيانات من المكوّن الأب إلى المكوّنات الفرعية.", code: "function CourseCard({ title }) {\n  return <article>{title}</article>;\n}\n\n<CourseCard title=\"أساسيات React\" />" },
      { slug: "react-3", title: "الحالة والتفاعل", duration: "١٨ دقيقة", summary: "استخدم الحالة لتحديث الواجهة عند تفاعل المستخدم.", code: "const [count, setCount] = useState(0);\n\n<button onClick={() => setCount(count + 1)}>\n  أنجزت {count} دروس\n</button>" },
      { slug: "react-4", title: "القوائم والنماذج", duration: "٢٠ دقيقة", summary: "اعرض مجموعات من العناصر وتعامل مع إدخال المستخدم.", code: "{courses.map((course) => (\n  <CourseCard key={course.id} {...course} />\n))}" },
    ],
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getLesson(slug: string) {
  for (const course of courses) {
    const lesson = course.lessons.find((item) => item.slug === slug);
    if (lesson) return { course, lesson };
  }
  return undefined;
}