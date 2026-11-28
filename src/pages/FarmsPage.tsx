import React from 'react';
import { TopBarTab, EmptyState } from '../components';
import { Sprout } from 'lucide-react';

export const FarmsPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col">
      <TopBarTab title="My Farms" />
      <div className="px-5 space-y-3 pt-2">
        <EmptyState
          icon={<Sprout size={28} className="text-forest" />}
          title="Banana Plots (6.0 Acres)"
          message="Management dashboard for Plot A, Plot B, and Plot C stages and harvest forecasts."
        />
      </div>
    </div>
  );
};
