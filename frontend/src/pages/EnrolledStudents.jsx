import { useEffect, useState } from "react";
import { useFetch } from "../hooks/useFetch";
import AddStudentForm from "../components/AddStudentForm";
import authService from "../services/authService";
import { getInitials, getStudentTone } from "../utils/studentDisplay";

const EnrolledStudents = () => {
  const { execute, loading, data, error } = useFetch(
    authService.getStudentsData,
  );
  useEffect(() => {
    const fetchStudentsData = async () => {
      const response = await execute();
      if (response) {
        console.log("students data fetched successfull", response);
      }
    };
    fetchStudentsData();
  }, [execute]);

  const [query, setQuery] = useState("");
  const [grade, setGrade] = useState("All grades");
  const [formOpen, setFormOpen] = useState(false);
  const [localStudents, setLocalStudents] = useState([]);
  const isLoading = loading || (data === null && !error);
  const students = Array.isArray(data) ? data : [];
  const grades = [
    ...new Set(
      [...students, ...localStudents]
        .map((student) => student.className)
        .filter(Boolean),
    ),
  ].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const normalizedQuery = query.trim().toLowerCase();
  const filteredStudents = [...localStudents, ...students].filter((student) => {
    const matchesGrade = grade === "All grades" || student.className === grade;
    const matchesQuery =
      !normalizedQuery ||
      `${student.name ?? ""} ${student.rollNo ?? ""} ${student.className ?? ""}`
        .toLowerCase()
        .includes(normalizedQuery);
    return matchesGrade && matchesQuery;
  });
  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-[#3f7d5b]">
            Your school directory
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#18324b] sm:text-4xl">
            Enrolled students
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Browse student records by name, ID, or grade.
          </p>
        </div>
        <div className="text-sm text-slate-500">
          <span className="font-semibold text-[#18324b]">
            {isLoading || error ? "—" : filteredStudents.length}
          </span>{" "}
          students shown
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setFormOpen((open) => !open)}
          aria-expanded={formOpen}
          aria-controls="add-student-form"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#18324b] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#244765] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f7d5b]"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            {formOpen ? "−" : "+"}
          </span>
          {formOpen ? "Close form" : "Add student"}
        </button>
      </div>

      {formOpen && (
        <AddStudentForm
          onCancel={() => setFormOpen(false)}
          onSubmit={(newStudent) =>
            setLocalStudents((prev) => [newStudent, ...prev])
          }
        />
      )}

      <section
        aria-label="Find students"
        className="flex flex-col gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200 sm:flex-row sm:items-center"
      >
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search students</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          >
            ⌕
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by student, ID, or grade"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-[#18324b] placeholder:text-slate-400 focus:border-[#3f7d5b] focus:outline-none focus:ring-2 focus:ring-[#3f7d5b]/20"
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-500">
          <span className="sr-only">Filter by grade</span>
          <select
            value={grade}
            onChange={(event) => setGrade(event.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-[#18324b] focus:border-[#3f7d5b] focus:outline-none focus:ring-2 focus:ring-[#3f7d5b]/20 sm:w-44"
          >
            <option>All grades</option>
            {grades.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </section>

      {isLoading ? (
        <section
          role="status"
          aria-live="polite"
          className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200"
        >
          <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50/70 px-6 py-3.5 text-sm font-medium text-slate-600">
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-[#3f7d5b]"
            />
            Loading...
          </div>
          <ul className="divide-y divide-slate-100" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, index) => (
              <li
                key={index}
                className="grid animate-pulse gap-3 px-4 py-4 md:grid-cols-[minmax(220px,1.7fr)_1fr_0.7fr_0.7fr] md:items-center md:gap-4 md:px-6"
              >
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 shrink-0 rounded-full bg-slate-200" />
                  <span className="h-4 w-36 rounded bg-slate-200" />
                </div>
                <span className="hidden h-4 w-20 rounded bg-slate-200 md:block" />
                <span className="h-4 w-16 rounded bg-slate-200" />
                <span className="h-4 w-10 rounded bg-slate-200 md:ml-auto" />
              </li>
            ))}
          </ul>
        </section>
      ) : error ? (
        <section
          role="alert"
          className="rounded-2xl bg-white px-5 py-14 text-center ring-1 ring-slate-200"
        >
          <h3 className="font-semibold text-[#18324b]">
            Couldn&apos;t load students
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
      ) : filteredStudents.length === 0 ? (
        <section className="rounded-2xl bg-white px-5 py-14 text-center ring-1 ring-slate-200">
          <h3 className="font-semibold text-[#18324b]">No students found</h3>
          <p className="mt-1 text-sm text-slate-500">
            Try another name or choose a different grade.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setGrade("All grades");
            }}
            className="mt-4 rounded-lg px-3 py-2 text-sm font-semibold text-[#3f7d5b] hover:bg-[#edf4ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3f7d5b]"
          >
            Clear filters
          </button>
        </section>
      ) : (
        <section
          className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200"
          aria-label="Student records"
        >
          <div className="hidden grid-cols-[minmax(220px,1.7fr)_1fr_0.7fr_0.7fr] gap-4 border-b border-slate-200 bg-slate-50/70 px-6 py-3 text-xs font-semibold text-slate-500 md:grid">
            <span>Student</span>
            <span>Student ID</span>
            <span>Grade</span>
            <span className="text-right">Marks</span>
          </div>
          <ul className="divide-y divide-slate-100">
            {filteredStudents.map((student) => (
              <li
                key={student._id ?? student.rollNo}
                className="grid gap-3 px-4 py-4 md:grid-cols-[minmax(220px,1.7fr)_1fr_0.7fr_0.7fr] md:items-center md:gap-4 md:px-6"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ${getStudentTone(student.rollNo ?? student._id ?? student.name)}`}
                  >
                    {getInitials(student.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-[#18324b]">
                      {student.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500 md:hidden">
                      {student.rollNo} · Age {student.age}
                    </span>
                  </span>
                </div>
                <span className="hidden text-sm text-slate-600 md:block">
                  {student.rollNo}
                </span>
                <span className="flex items-center justify-between text-sm text-slate-600 md:block">
                  <span className="text-xs text-slate-400 md:hidden">
                    Grade
                  </span>
                  {student.className ?? "—"}
                </span>
                <span className="flex items-center justify-between text-sm font-semibold text-[#18324b] md:justify-end">
                  <span className="text-xs font-normal text-slate-400 md:hidden">
                    Marks
                  </span>
                  {student.marks != null ? `${student.marks}%` : "—"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default EnrolledStudents;
