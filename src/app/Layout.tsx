import React from 'react';
import { Outlet } from 'react-router-dom';
import { PhoneShell } from '../components/layout/PhoneShell';

export const Layout: React.FC = () => {
  return (
    <PhoneShell>
      <Outlet />
    </PhoneShell>
  );
};
