import { DateTime } from "gt-next";

type Appointment = {
  id: number;
  doctor: string;
  type: React.ReactNode;
  date: Date;
  status: React.ReactNode;
  statusKey: "confirmed" | "pending";
};

export default function AppointmentCard({
  appointment,
}: {
  appointment: Appointment;
}) {
  const statusColor =
    appointment.statusKey === "confirmed"
      ? "text-emerald-400 bg-emerald-400/10 border-emerald-400/20"
      : "text-amber-400 bg-amber-400/10 border-amber-400/20";

  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-neutral-100">
          {appointment.type}
        </p>
        <p className="text-sm text-neutral-500 mt-0.5">{appointment.doctor}</p>
      </div>
      <div className="flex items-center gap-4">
        <p className="text-sm text-neutral-400 whitespace-nowrap">
          <DateTime>{appointment.date}</DateTime>
        </p>
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${statusColor}`}
        >
          {appointment.status}
        </span>
      </div>
    </div>
  );
}
