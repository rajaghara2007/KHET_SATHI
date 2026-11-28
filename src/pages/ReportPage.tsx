import React from 'react';
import { TopBarInner, Card } from '../components';

export const ReportPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col">
      <TopBarInner title="Report Crop Damage" />
      <div className="px-5 space-y-3 pt-4">
        <Card className="space-y-2">
          <h3 className="text-card-title font-semibold text-ink">Crop Damage Assessment</h3>
          <p className="text-caption text-muted">
            PMFBY crop insurance dossier, affected acreage calculation, and evidence upload placeholder.
          </p>
        </Card>
      </div>
    </div>
  );
};
