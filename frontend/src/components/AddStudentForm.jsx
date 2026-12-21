import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import authService from "../services/authService";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  rollNo: z.string().trim().min(2, "Roll No must be at least 2 characters"),
  age: z.string().min(1, "Age must be at least 1 character"),
  className: z.string().trim().min(2, "Class must be at least 2 characters"),
  marks: z.string().min(1, "Marks must be at least 1 character"),
});
const baseFieldClassName =
  "mt-2 w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-[#18324b] placeholder:text-slate-400 focus:outline-none focus:ring-2";
const getFieldClassName = (hasError) =>
  `${baseFieldClassName} ${
    hasError
      ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/20"
      : "border-slate-200 focus:border-[#3f7d5b] focus:ring-[#3f7d5b]/20"
  }`;

const initialFormData = {
  name: "",
  rollNo: "",
  age: "",
  className: "",
  marks: "",
};

const AddStudentForm = ({ onCancel, onSubmit }) => {
  const { execute, loading, error } = useFetch(authService.addStudent);
  const [formData, setFormData] = useState(initialFormData);
  const [successMessage, setSuccessMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (successMessage) setSuccessMessage("");
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setSuccessMessage("");
    const result = registerSchema.safeParse(formData);
    if (!result.success) {
      setFieldErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setFieldErrors({});
    const response = await execute(result.data);
    if (response) {
      setFormData(initialFormData);
      setSuccessMessage("Student added successfully.");
      onSubmit?.(response);
    }
  };

  return (
    <section
      id="add-student-form"
      className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200"
      aria-labelledby="add-student-heading"
    >
      <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
        <p className="text-sm font-medium text-[#3f7d5b]">Student record</p>
        <h3
          id="add-student-heading"
          className="mt-1 text-xl font-semibold tracking-tight text-[#18324b]"
        >
          Add a student
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Enter the student details below to create a new record.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        aria-busy={loading}
        className="px-5 py-6 sm:px-7"
      >
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {error}
          </div>
        )}

        {successMessage && !error && (
          <div
            role="status"
            aria-live="polite"
            className="mb-5 rounded-lg border border-[#a8c8b3] bg-[#eaf1ed] px-4 py-3 text-sm text-[#285a40]"
          >
            {successMessage}
          </div>
        )}

        <fieldset disabled={loading} className="min-w-0 disabled:opacity-70">
          <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
              Student name
              <input
                name="name"
                type="text"
                placeholder="e.g. Sharma"
                className={getFieldClassName(Boolean(fieldErrors.name?.[0]))}
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.name?.[0])}
                aria-describedby={fieldErrors.name?.[0] ? "name-error" : undefined}
              />
              {fieldErrors.name?.[0] && (
                <p id="name-error" className="mt-1 text-xs font-normal text-rose-600">
                  {fieldErrors.name[0]}
                </p>
              )}
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Roll number
              <input
                name="rollNo"
                type="text"
                placeholder="e.g. ST-2042"
                className={getFieldClassName(Boolean(fieldErrors.rollNo?.[0]))}
                value={formData.rollNo}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.rollNo?.[0])}
                aria-describedby={fieldErrors.rollNo?.[0] ? "rollNo-error" : undefined}
              />
              {fieldErrors.rollNo?.[0] && (
                <p id="rollNo-error" className="mt-1 text-xs font-normal text-rose-600">
                  {fieldErrors.rollNo[0]}
                </p>
              )}
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Age
              <input
                name="age"
                type="number"
                inputMode="numeric"
                placeholder="Student age"
                className={getFieldClassName(Boolean(fieldErrors.age?.[0]))}
                value={formData.age}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.age?.[0])}
                aria-describedby={fieldErrors.age?.[0] ? "age-error" : undefined}
              />
              {fieldErrors.age?.[0] && (
                <p id="age-error" className="mt-1 text-xs font-normal text-rose-600">
                  {fieldErrors.age[0]}
                </p>
              )}
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Class
              <input
                name="className"
                type="text"
                placeholder="e.g. Grade 8"
                className={getFieldClassName(Boolean(fieldErrors.className?.[0]))}
                value={formData.className}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.className?.[0])}
                aria-describedby={fieldErrors.className?.[0] ? "className-error" : undefined}
              />
              {fieldErrors.className?.[0] && (
                <p id="className-error" className="mt-1 text-xs font-normal text-rose-600">
                  {fieldErrors.className[0]}
                </p>
              )}
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Marks
              <input
                name="marks"
                type="number"
                inputMode="decimal"
                placeholder="Enter marks"
                className={getFieldClassName(Boolean(fieldErrors.marks?.[0]))}
                value={formData.marks}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.marks?.[0])}
                aria-describedby={fieldErrors.marks?.[0] ? "marks-error" : undefined}
              />
              {fieldErrors.marks?.[0] && (
                <p id="marks-error" className="mt-1 text-xs font-normal text-rose-600">
                  {fieldErrors.marks[0]}
                </p>
              )}
            </label>
          </div>
        </fieldset>

        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3f7d5b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#18324b] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#244765] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f7d5b] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading && (
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
            )}
            {loading ? "Adding student..." : "Add student"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default AddStudentForm;
