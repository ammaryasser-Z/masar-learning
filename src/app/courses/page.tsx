import CourseExplorer from "@/components/course-explorer";
import { courses } from "@/lib/courses";

export default function CoursesPage() {
  return (
    <main className="page-wrap">
      <div className="page-intro">
        <span className="eyebrow">دليلك العملي</span>
        <h1>مسارات تعلّم البرمجة</h1>
        <p>اختر مهارة، ابدأ من مستواك، وابنِ معرفة تقدر تستخدمها.</p>
      </div>
      <CourseExplorer courses={courses} />
    </main>
  );
}
