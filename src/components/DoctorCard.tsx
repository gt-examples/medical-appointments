import { T, Num } from "gt-next";

type Doctor = {
  id: number;
  name: string;
  specialty: React.ReactNode;
  available: boolean;
  availableLabel: React.ReactNode;
  waitMinutes: number;
  noAppointmentsLabel?: React.ReactNode;
};

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-medium text-neutral-100">{doctor.name}</p>
          <p className="text-xs text-neutral-500 mt-0.5">{doctor.specialty}</p>
        </div>
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
            doctor.available
              ? "text-emerald-400 bg-emerald-400/10 border-emerald-400/20"
              : "text-neutral-500 bg-neutral-800 border-neutral-700"
          }`}
        >
          {doctor.availableLabel}
        </span>
      </div>
      {doctor.available ? (
        <T>
          <div className="text-xs text-neutral-400 space-y-1">
            <p>
              Wait time: <Num>{doctor.waitMinutes}</Num> min
            </p>
          </div>
        </T>
      ) : (
        <p className="text-xs text-neutral-500">
          {doctor.noAppointmentsLabel}
        </p>
      )}
    </div>
  );
}
