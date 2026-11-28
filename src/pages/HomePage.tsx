import React from 'react';
import { TopBarTab, Card, EmptyState } from '../components';
import { Sprout } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col">
      <TopBarTab isHomeLogo subtitle="Banana Advisory" />
      <div className="px-5 space-y-3 pt-2">
        <EmptyState
          icon={<Sprout size={28} className="text-forest" />}
          title="Home Dashboard"
          message="AI Banana Advisory homepage placeholder. Foundation ready."
        />
      </div>
    </div>
  );
};
