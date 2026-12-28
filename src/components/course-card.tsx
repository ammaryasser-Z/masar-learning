import Link from "next/link";
import { ArrowUpLeft, Clock3 } from "lucide-react";
import type { Course } from "@/lib/courses";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="course-card">
      <div className={`course-mark mark-${course.color}`} aria-hidden="true">{course.mark}</div>
      <div className="course-meta"><span>{course.category}</span><span className="level-tag">{course.level}</span></div>
      <h3>{course.title}</h3>
      <p>{course.subtitle}</p>
      <div className="course-card-bottom">
        <span className="muted-line"><Clock3 size={15} /> {course.duration}</span>
        <Link className="round-link" href={`/courses/${course.slug}`} aria-label={`ابدأ ${course.title}`}><ArrowUpLeft size={18} /></Link>
      </div>
    </article>
  );
}