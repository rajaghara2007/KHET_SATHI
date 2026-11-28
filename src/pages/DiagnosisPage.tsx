import React from 'react';
import { TopBarInner, Card, StatusPill, Button } from '../components';

export const DiagnosisPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col">
      <TopBarInner title="AI Diagnosis" />
      <div className="px-5 space-y-4 pt-4">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-card-title font-semibold text-ink">Sigatoka Leaf Spot</h3>
            <StatusPill status="moderate" label="Moderate" />
          </div>
          <p className="text-caption text-muted">
            92% match based on foliar yellow halo lesions. Treatment protocol ready.
          </p>
        </Card>

        <Button variant="primary" fullWidth>
          View Treatment Action
        </Button>
      </div>
    </div>
  );
};
