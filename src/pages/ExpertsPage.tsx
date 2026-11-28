import React from 'react';
import { TopBarInner, Card } from '../components';

export const ExpertsPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col">
      <TopBarInner title="Expert Support" />
      <div className="px-5 space-y-3 pt-4">
        <Card className="space-y-2">
          <h3 className="text-card-title font-semibold text-ink">KVK Agronomist Desk</h3>
          <p className="text-caption text-muted">
            Direct audio and advisory access to certified ICAR scientists & pathologists placeholder.
          </p>
        </Card>
      </div>
    </div>
  );
};
