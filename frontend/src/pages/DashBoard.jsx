import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import authService from "../services/authService";
import {
  getGradeColor,
  getInitials,
  getStudentTone,
} from "../utils/studentDisplay";

const Stat = ({ label, value, note }) => (
  <article className="border-l-2 border-[#a8c8b3] py-1 pl-4">
    <p className="text-sm text-slate-500">{label}</p>
    <p className="mt-2 text-3xl font-semibold tracking-tight text-[#18324b]">
      {value}
    </p>
    <p className="mt-1 text-xs text-slate-500">{note}</p>
  </article>
);
const currentDate = new Date().toLocaleDateString("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const DashBoard = () => {
  const { execute, loading, data, error } = useFetch(
    authService.getStudentsData,
  );

  useEffect(() => {
    execute();
  }, [execute]);

  const isLoading = loading || (data === null && !error);
  const students = Array.isArray(data) ? data : [];
  const totalStudents = students.length;
  const studentsWithMarks = students.filter(
    (student) => typeof student.marks === "number",
  );
  const average =
    studentsWithMarks.length > 0
      ? Math.round(
          studentsWithMarks.reduce((sum, student) => sum + student.marks, 0) /
            studentsWithMarks.length,
        )
      : 0;

  const gradeCounts = students.reduce((acc, student) => {
    const gradeName = student.className || "Unassigned";
    acc[gradeName] = (acc[gradeName] ?? 0) + 1;
    return acc;
  }, {});
  const classSummary = Object.entries(gradeCounts)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([name, count], index) => ({
      name,
      count,
      color: getGradeColor(index),
    }));
  const recentStudents = students.slice(-4).reverse();

  return (
    <div className="space-y-9">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#3f7d5b]">
            {currentDate}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#18324b] sm:text-4xl">
            A clear view of every learner.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
            Your school at a glance. See how students are spread across grades
            and check in on recent records.
          </p>
        </div>
        <Link
          to="/students"
          className="inline-flex w-fit items-center rounded-lg bg-[#18324b] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#244765] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f7d5b]"
        >
          View all students
        </Link>
      </section>

      {isLoading ? (
        <section
          role="status"
          aria-live="polite"
          className="rounded-2xl bg-white px-6 py-16 text-center ring-1 ring-slate-200"
        >
          <span
            aria-hidden="true"
            className="mx-auto block h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-[#3f7d5b]"
          />
          <p className="mt-3 text-sm font-medium text-slate-600">Loading...</p>
        </section>
      ) : error ? (
        <section
          role="alert"
          className="rounded-2xl bg-white px-5 py-14 text-center ring-1 ring-slate-200"
        >
          <h3 className="font-semibold text-[#18324b]">
            Couldn&apos;t load dashboard data
          </h3>
          <p className="mt-1 text-sm text-slate-500">{error}</p>
          <button
            type="button"
            onClick={() => execute()}
            className="mt-4 rounded-lg px-3 py-2 text-sm font-semibold text-[#3f7d5b] hover:bg-[#edf4ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3f7d5b]"
          >
            Try again
          </button>
        </section>
      ) : (
        <>
          <section
            aria-label="Student overview"
            className="grid gap-7 border-y border-slate-200 py-6 sm:grid-cols-3 sm:gap-4"
          >
            <Stat
              label="Students enrolled"
              value={totalStudents}
              note={`Across ${classSummary.length} ${classSummary.length === 1 ? "grade" : "grades"}`}
            />
            <Stat
              label="Grades"
              value={classSummary.length}
              note="Active grade levels"
            />
            <Stat
              label="Average marks"
              value={studentsWithMarks.length > 0 ? `${average}%` : "—"}
              note="From enrolled student records"
            />
          </section>

          <section className="grid gap-8 lg:grid-cols-[1.05fr_1.4fr]">
            <article className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-[#18324b]">
                    Students by grade
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Enrollment across the school
                  </p>
                </div>
                <span className="rounded-full bg-[#eaf1ed] px-3 py-1 text-xs font-semibold text-[#285a40]">
                  {classSummary.length}{" "}
                  {classSummary.length === 1 ? "grade" : "grades"}
                </span>
              </div>
              <div
                className="mt-7 flex h-3 overflow-hidden rounded-full bg-slate-100"
                aria-label="Grade enrollment distribution"
              >
                {totalStudents > 0 &&
                  classSummary.map((grade) => (
                    <div
                      key={grade.name}
                      className={grade.color}
                      style={{
                        width: `${(grade.count / totalStudents) * 100}%`,
                      }}
                      title={`${grade.name}: ${grade.count}`}
                    />
                  ))}
              </div>
              {classSummary.length === 0 ? (
                <p className="mt-6 text-sm text-slate-500">No students yet.</p>
              ) : (
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
                  {classSummary.map((grade) => (
                    <li key={grade.name} className="flex items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-sm ${grade.color}`}
                      />
                      <span className="min-w-0 flex-1 text-sm text-slate-600">
                        {grade.name}
                      </span>
                      <span className="text-sm font-semibold text-[#18324b]">
                        {grade.count}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>

            <article className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
              <div className="flex items-center justify-between px-5 py-5 sm:px-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#18324b]">
                    Recently added
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Latest enrolled student records
                  </p>
                </div>
                <Link
                  to="/students"
                  className="text-sm font-semibold text-[#3f7d5b] hover:text-[#285a40] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3f7d5b]"
                >
                  See all
                </Link>
              </div>
              {recentStudents.length === 0 ? (
                <p className="px-5 pb-6 text-sm text-slate-500 sm:px-6">
                  No students enrolled yet.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {recentStudents.map((student) => (
                    <li
                      key={student._id ?? student.rollNo}
                      className="flex items-center gap-3 px-5 py-3.5 sm:px-6"
                    >
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ${getStudentTone(student.rollNo ?? student._id ?? student.name)}`}
                      >
                        {getInitials(student.name)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-[#18324b]">
                          {student.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {student.rollNo} · {student.className ?? "—"}
                        </span>
                      </span>
                      <span className="text-sm font-semibold text-[#18324b]">
                        {student.marks != null ? `${student.marks}%` : "—"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </section>
        </>
      )}
    </div>
  );
};

export default DashBoard;
