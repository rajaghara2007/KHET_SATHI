import React from 'react';
import { TopBarTab, EmptyState } from '../components';
import { Sparkles } from 'lucide-react';

export const AskPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col">
      <TopBarTab title="Ask AI" />
      <div className="px-5 space-y-3 pt-2">
        <EmptyState
          icon={<Sparkles size={28} className="text-forest" />}
          title="Ask AI Assistant"
          message="Multilingual ICAR-grounded agricultural intelligence for your banana crop. Foundation ready."
        />
      </div>
    </div>
  );
};
