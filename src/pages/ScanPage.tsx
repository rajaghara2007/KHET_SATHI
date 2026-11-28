import React from 'react';
import { TopBarInner, Card, Button } from '../components';
import { Camera } from 'lucide-react';

export const ScanPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col">
      <TopBarInner title="Scan Crop" />
      <div className="px-5 space-y-4 pt-4">
        <Card className="flex flex-col items-center text-center p-6 space-y-3">
          <div className="w-14 h-14 rounded-full bg-tint-success text-forest flex items-center justify-center">
            <Camera size={28} />
          </div>
          <h3 className="text-section font-bold text-ink">Camera Disease Scanner</h3>
          <p className="text-caption text-muted">
            Scan banana plant leaves for instant pest & disease diagnosis with confidence metrics.
          </p>
        </Card>

        <Button variant="primary" fullWidth icon={<Camera size={20} />}>
          Open Camera
        </Button>
      </div>
    </div>
  );
};
