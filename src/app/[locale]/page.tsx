import { T, Num } from "gt-next";
import { getGT } from "gt-next/server";
import { LocaleSelector } from "gt-next";
import AppointmentCard from "@/components/AppointmentCard";
import DoctorCard from "@/components/DoctorCard";

export default async function Home() {
  const gt = await getGT();

  const confirmedLabel = gt("Confirmed");
  const pendingLabel = gt("Pending");
  const availableLabel = gt("Available");
  const unavailableLabel = gt("Unavailable");
  const noAppointmentsLabel = gt("No appointments available today");

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      specialty: gt("Family Medicine"),
      available: true,
      availableLabel,
      nextSlot: new Date(2026, 1, 20, 9, 30),
      waitMinutes: 15,
    },
    {
      id: 2,
      name: "Dr. James Rodriguez",
      specialty: gt("Cardiology"),
      available: true,
      availableLabel,
      nextSlot: new Date(2026, 1, 20, 11, 0),
      waitMinutes: 30,
    },
    {
      id: 3,
      name: "Dr. Amira Patel",
      specialty: gt("Dermatology"),
      available: false,
      availableLabel: unavailableLabel,
      nextSlot: new Date(2026, 1, 21, 14, 0),
      waitMinutes: 0,
      noAppointmentsLabel,
    },
    {
      id: 4,
      name: "Dr. Michael Kim",
      specialty: gt("Pediatrics"),
      available: true,
      availableLabel,
      nextSlot: new Date(2026, 1, 20, 10, 15),
      waitMinutes: 10,
    },
  ];

  const appointments = [
    {
      id: 1,
      doctor: "Dr. Sarah Chen",
      type: gt("Annual Physical"),
      date: new Date(2026, 1, 20, 9, 30),
      status: confirmedLabel,
      statusKey: "confirmed" as const,
    },
    {
      id: 2,
      doctor: "Dr. James Rodriguez",
      type: gt("Follow-up Visit"),
      date: new Date(2026, 1, 22, 14, 0),
      status: pendingLabel,
      statusKey: "pending" as const,
    },
    {
      id: 3,
      doctor: "Dr. Amira Patel",
      type: gt("Skin Consultation"),
      date: new Date(2026, 2, 5, 11, 30),
      status: confirmedLabel,
      statusKey: "confirmed" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200">
      <header className="border-b border-neutral-800 bg-neutral-950">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="https://generaltranslation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 hover:text-neutral-200 transition-colors"
            >
              General Translation
            </a>
            <span className="text-neutral-700">/</span>
            <h1 className="text-sm font-semibold text-neutral-100">
              {gt("Medical Appointments")}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/gt-examples/medical-appointments"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-neutral-200 transition-colors"
              aria-label="View on GitHub"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <LocaleSelector />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Disclaimer */}
        <div className="mb-8 rounded-lg border border-neutral-800 bg-neutral-900/50 px-4 py-3">
          <p className="text-xs text-neutral-500">
            <T>
              This is an example application built with General Translation to
              demonstrate internationalization. It is not a real medical
              scheduling service.
            </T>
          </p>
        </div>

        {/* Hero */}
        <div className="mb-12">
          <T>
            <h2 className="text-2xl font-semibold text-neutral-100 mb-3">
              Appointment Scheduler
            </h2>
            <p className="text-base text-neutral-400 max-w-xl leading-relaxed">
              Book appointments, check doctor availability, and view estimated
              wait times — all translated across languages.
            </p>
          </T>
        </div>

        {/* Upcoming Appointments */}
        <section className="mb-12">
          <h3 className="text-lg font-semibold text-neutral-100 mb-4">
            {gt("Upcoming Appointments")}
          </h3>
          <div className="space-y-3">
            {appointments.map((appt) => (
              <AppointmentCard key={appt.id} appointment={appt} />
            ))}
          </div>
        </section>

        {/* Doctor Availability */}
        <section className="mb-12">
          <h3 className="text-lg font-semibold text-neutral-100 mb-4">
            {gt("Doctor Availability")}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {doctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <section>
          <h3 className="text-lg font-semibold text-neutral-100 mb-4">
            {gt("Today's Overview")}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <T>
              <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
                <p className="text-sm text-neutral-500 mb-1">
                  Available Doctors
                </p>
                <p className="text-2xl font-semibold text-neutral-100">
                  <Num>{3}</Num>
                </p>
              </div>
              <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
                <p className="text-sm text-neutral-500 mb-1">
                  Upcoming Appointments
                </p>
                <p className="text-2xl font-semibold text-neutral-100">
                  <Num>{3}</Num>
                </p>
              </div>
              <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
                <p className="text-sm text-neutral-500 mb-1">
                  Average Wait Time
                </p>
                <p className="text-2xl font-semibold text-neutral-100">
                  <Num>{18}</Num> min
                </p>
              </div>
            </T>
          </div>
        </section>
      </main>
    </div>
  );
}
