// Shared, editable list of shifts.
// Starts from the sample data in employeeData.ts. Admin edits update this list,
// so My Shifts, Payroll and Admin all see the same shifts.
// Edits only live in memory for now and reset when the app reloads; when Supabase
// is added, load the list from the database and make updateShift save to it.

import { createContext, ReactNode, useContext, useState } from 'react';
import { Shift, shifts as sampleShifts } from './employeeData';

type ShiftsContextValue = {
  shifts: Shift[];
  updateShift: (updated: Shift) => void;
};

const ShiftsContext = createContext<ShiftsContextValue | null>(null);

// Keep shifts in date/time order so edits to a date move the shift into place.
function sortShifts(list: Shift[]): Shift[] {
  return [...list].sort((a, b) =>
    (a.date + a.startTime).localeCompare(b.date + b.startTime),
  );
}

export function ShiftsProvider({ children }: { children: ReactNode }) {
  const [shifts, setShifts] = useState<Shift[]>(() => sortShifts(sampleShifts));

  const updateShift = (updated: Shift) => {
    setShifts((current) =>
      sortShifts(current.map((shift) => (shift.id === updated.id ? updated : shift))),
    );
  };

  return (
    <ShiftsContext.Provider value={{ shifts, updateShift }}>
      {children}
    </ShiftsContext.Provider>
  );
}

export function useShifts() {
  const context = useContext(ShiftsContext);
  if (!context) {
    throw new Error('useShifts must be used inside <ShiftsProvider>');
  }
  return context;
}
