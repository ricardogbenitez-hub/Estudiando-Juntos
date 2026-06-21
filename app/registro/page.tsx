"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import SectionHeading from "@/components/ui/SectionHeading";
import RoleCard from "@/components/registro/RoleCard";
import RegisterForm from "@/components/registro/RegisterForm";
import SuccessState from "@/components/registro/SuccessState";

type Role = "alumno" | "tutor";

export default function RegistroPage() {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <main className="max-w-4xl mx-auto px-4 pt-12 pb-20">
      <AnimatePresence mode="wait">
        {isSuccess && selectedRole ? (
          <motion.div key="success">
            <SuccessState role={selectedRole} />
          </motion.div>
        ) : (
          <motion.div key="form">
            <SectionHeading title="Únete a Estudiando Juntos" subtitle="¿Cómo quieres participar?" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <RoleCard
                role="alumno"
                selected={selectedRole === "alumno"}
                onSelect={() => setSelectedRole("alumno")}
              />
              <RoleCard
                role="tutor"
                selected={selectedRole === "tutor"}
                onSelect={() => setSelectedRole("tutor")}
              />
            </div>

            <AnimatePresence>
              {selectedRole !== null && (
                <motion.div
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  variants={fadeUp}
                  className="border-t border-[var(--color-border)] mt-10 pt-10"
                >
                  <h2 className="font-poppins font-semibold text-xl text-[var(--color-ink)]">
                    Datos de {selectedRole === "alumno" ? "alumno" : "tutor"}
                  </h2>
                  <RegisterForm role={selectedRole} onSuccess={() => setIsSuccess(true)} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
