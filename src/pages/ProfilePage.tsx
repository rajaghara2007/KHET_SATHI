import React from 'react';
import { TopBarTab, Card } from '../components';

export const ProfilePage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col">
      <TopBarTab title="Profile" />
      <div className="px-5 space-y-3 pt-2">
        <Card className="space-y-2">
          <h3 className="text-card-title font-semibold text-ink">Ramesh Patel (PRO)</h3>
          <p className="text-caption text-muted">
            Kisan Mitra • Rajkot, Gujarat • Member since Jan 2026. Account settings placeholder.
          </p>
        </Card>
      </div>
    </div>
  );
};
