"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Course } from "@/lib/courses";
import CourseCard from "@/components/course-card";

export default function CourseExplorer({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("الكل");
  const filtered = useMemo(() => courses.filter((course) => {
    const matchesText = `${course.title} ${course.category} ${course.subtitle}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesText && (level === "الكل" || course.level === level);
  }), [courses, query, level]);

  return (
    <>
      <div className="explorer-controls">
        <label className="search-field"><Search size={19} /><span className="sr-only">ابحث عن دورة</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن مهارة أو لغة..." /></label>
        <label className="filter-field"><SlidersHorizontal size={17} /><span className="sr-only">تصفية حسب المستوى</span><select value={level} onChange={(event) => setLevel(event.target.value)}><option>الكل</option><option>مبتدئ</option><option>متوسط</option></select></label>
      </div>
      <p className="results-count" aria-live="polite">{filtered.length} مسارات متاحة</p>
      {filtered.length ? <div className="course-grid">{filtered.map((course) => <CourseCard course={course} key={course.slug} />)}</div> : <div className="empty-state"><Search size={25} /><h2>ما لقينا نتيجة</h2><p>جرّب كلمة ثانية أو غيّر مستوى الدورة.</p></div>}
    </>
  );
}