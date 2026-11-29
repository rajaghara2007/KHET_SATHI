import React from 'react';
import { TopBarTab, EmptyState } from '../components';
import { Clock } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col pb-32 bg-bg relative">
      <TopBarTab title="History" />
      <div className="px-5 space-y-3 pt-2">
        <EmptyState
          icon={<Clock size={28} className="text-forest" />}
          title="Consultation History"
          message="Timeline of previous Sigatoka diagnoses, Mandi price checks, and weevil inspections."
        />
        {/* Bottom clearance spacer */}
        <div className="h-8 shrink-0" />
      </div>
    </div>
  );
};
