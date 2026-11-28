import React from 'react';
import { TopBarInner, Card, Button } from '../components';

export const LoginPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col">
      <TopBarInner title="Sign In" />
      <div className="px-5 space-y-4 pt-4">
        <Card className="space-y-2">
          <h3 className="text-section font-bold text-ink">Welcome to KhetSathi</h3>
          <p className="text-caption text-muted">
            Mobile-first AI Banana Advisor for Indian farmers. Enter your registered mobile number to proceed.
          </p>
        </Card>

        <Button variant="primary" fullWidth>
          Get OTP
        </Button>
      </div>
    </div>
  );
};
