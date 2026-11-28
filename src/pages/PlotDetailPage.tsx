import React from 'react';
import { useParams } from 'react-router-dom';
import { TopBarInner, Card } from '../components';

export const PlotDetailPage: React.FC = () => {
  const { plotId } = useParams();
  const title = plotId ? `Plot ${plotId.replace('plot-', '').toUpperCase()}` : 'Plot Detail';

  return (
    <div className="flex-1 flex flex-col">
      <TopBarInner title={title} />
      <div className="px-5 space-y-3 pt-4">
        <Card className="space-y-2">
          <h3 className="text-card-title font-semibold text-ink">{title} Overview</h3>
          <p className="text-caption text-muted">
            Detailed vegetative stage timeline, canopy inspection tasks, and harvest yield model placeholder.
          </p>
        </Card>
      </div>
    </div>
  );
};
