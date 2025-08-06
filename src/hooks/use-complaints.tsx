'use client';

import * as React from 'react';
import { mockComplaints } from '@/lib/mock-data';
import type { Complaint } from '@/lib/types';

type ComplaintsContextType = {
  complaints: Complaint[];
  addComplaint: (complaint: Complaint) => void;
  updateComplaint: (
    complaintId: string,
    updates: Partial<Complaint>
  ) => void;
};

const ComplaintsContext = React.createContext<ComplaintsContextType | undefined>(
  undefined
);

export function ComplaintsProvider({ children }: { children: React.ReactNode }) {
  const [complaints, setComplaints] =
    React.useState<Complaint[]>(mockComplaints);

  const addComplaint = (complaint: Complaint) => {
    setComplaints((prev) => [complaint, ...prev]);
  };

  const updateComplaint = (
    complaintId: string,
    updates: Partial<Complaint>
  ) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === complaintId ? { ...c, ...updates } : c))
    );
  };

  return (
    <ComplaintsContext.Provider
      value={{ complaints, addComplaint, updateComplaint }}
    >
      {children}
    </ComplaintsContext.Provider>
  );
}

export function useComplaints() {
  const context = React.useContext(ComplaintsContext);
  if (context === undefined) {
    throw new Error('useComplaints must be used within a ComplaintsProvider');
  }
  return context;
}
