"use client";

import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

type Role = "alumno" | "tutor";

interface RegisterFormProps {
  role: Role;
  onSuccess: () => void;
}

interface FormErrors {
  fullName?: string;
  studentId?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  career?: string;
  semester?: string;
  subjects?: string;
}

export default function RegisterForm({ role, onSuccess }: RegisterFormProps) {
  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [career, setCareer] = useState("");
  const [semester, setSemester] = useState("");
  const [subjects, setSubjects] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = "El nombre debe tener al menos 3 caracteres.";
    }
    if (!/^\d{6}$/.test(studentId)) {
      nextErrors.studentId = "La matrícula debe tener exactamente 6 dígitos.";
    }
    if (!/@udem\.edu$/.test(email)) {
      nextErrors.email = "El correo debe terminar en @udem.edu.";
    }
    if (password.length < 8) {
      nextErrors.password = "La contraseña debe tener al menos 8 caracteres.";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Las contraseñas no coinciden.";
    }

    if (role === "tutor") {
      if (career.trim().length === 0) {
        nextErrors.career = "La carrera es requerida.";
      }
      const semesterNumber = Number(semester);
      if (!semester || semesterNumber < 1 || semesterNumber > 12) {
        nextErrors.semester = "El semestre debe estar entre 1 y 12.";
      }
      if (subjects.trim().length === 0) {
        nextErrors.subjects = "Indica al menos una materia.";
      }
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess();
    }, 600);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-6">
      <Input
        id="fullName"
        label="Nombre completo"
        type="text"
        required
        value={fullName}
        onChange={(event) => setFullName(event.target.value)}
        error={errors.fullName}
      />

      <Input
        id="studentId"
        label="Matrícula"
        type="text"
        required
        placeholder="000000"
        maxLength={6}
        value={studentId}
        onChange={(event) => setStudentId(event.target.value)}
        error={errors.studentId}
      />

      <Input
        id="email"
        label="Correo UDEM"
        type="email"
        required
        placeholder="nombre@udem.edu"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={errors.email}
      />

      <Input
        id="password"
        label="Contraseña"
        type="password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={errors.password}
      />

      <Input
        id="confirmPassword"
        label="Confirmar contraseña"
        type="password"
        required
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        error={errors.confirmPassword}
      />

      {role === "tutor" && (
        <>
          <Input
            id="career"
            label="Carrera"
            type="text"
            required
            value={career}
            onChange={(event) => setCareer(event.target.value)}
            error={errors.career}
          />

          <Input
            id="semester"
            label="Semestre actual"
            type="number"
            min={1}
            max={12}
            required
            value={semester}
            onChange={(event) => setSemester(event.target.value)}
            error={errors.semester}
          />

          <div className="flex flex-col gap-1.5">
            <Input
              id="subjects"
              label="Materias que puedes explicar"
              type="text"
              required
              placeholder="ej. Cálculo, Física I, Estadística"
              value={subjects}
              onChange={(event) => setSubjects(event.target.value)}
              error={errors.subjects}
            />
            <p className="text-xs text-[var(--color-muted)]">Separa las materias con comas</p>
          </div>
        </>
      )}

      <Button variant="primary" size="lg" type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Enviando..." : "Crear cuenta"}
      </Button>
    </form>
  );
}
