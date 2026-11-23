import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Sprout,
  Plus,
  Search,
  MessageSquare,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { useAppStore } from '../../lib/store';
import { caseService } from '../../services/caseService';
import type { CropCase } from '../../types';

export const HistoryScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { userProfile } = useAppStore();

  const [cases, setCases] = useState<CropCase[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'answered' | 'needs_more_info'>('all');
  const [filterCrop, setFilterCrop] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const userId = userProfile?.id || 'demo-user-1';

  useEffect(() => {
    loadCases();
  }, [userId]);

  const loadCases = async () => {
    setLoading(true);
    try {
      const list = await caseService.getCases(userId);
      setCases(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCases = cases.filter((c) => {
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
    const matchesCrop = filterCrop === 'all' || (c.crop_name && c.crop_name.toLowerCase().includes(filterCrop.toLowerCase()));
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.crop_name && c.crop_name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesCrop && matchesSearch;
  });

  return (
    <div className="flex-1 p-4 pb-24 space-y-4 bg-[#F6F8F4]">
      {/* Title & Ask Action */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-[#1C2520] tracking-tight flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#1B5E3B]" />
            Advisory & Case History
          </h2>
          <p className="text-xs text-[#68736C] font-semibold">
            परामर्श इतिहास • Past questions, diagnoses & solutions
          </p>
        </div>

        <button
          onClick={() => navigate('/ask')}
          className="touch-target px-3 py-1.5 bg-[#1B5E3B] text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm hover:bg-[#14472C] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Query</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#68736C] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search diagnoses, symptoms or crops..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5EAE4] rounded-2xl text-xs font-semibold text-[#1C2520] placeholder:text-[#68736C] focus:outline-none focus:border-[#1B5E3B] shadow-2xs"
        />
      </div>

      {/* Filter Status Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'all', label: 'All Cases (सभी)' },
          { id: 'answered', label: 'Answered (समाधान)' },
          { id: 'needs_more_info', label: 'Needs Info (अधूरी)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterStatus(tab.id as any)}
            className={`touch-target px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              filterStatus === tab.id
                ? 'bg-[#1B5E3B] text-white shadow-xs'
                : 'bg-white text-[#68736C] border border-[#E5EAE4] hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter Crop Chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
        {['all', 'Cotton', 'Wheat', 'Soybean', 'Groundnut', 'Rice'].map((crop) => (
          <button
            key={crop}
            type="button"
            onClick={() => setFilterCrop(crop)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
              filterCrop === crop
                ? 'bg-[#EBF3EE] text-[#1B5E3B] border border-[#1B5E3B]/40'
                : 'bg-white text-[#68736C] border border-[#E5EAE4]'
            }`}
          >
            {crop === 'all' ? 'All Crops' : crop}
          </button>
        ))}
      </div>

      {/* Cases List */}
      <div className="space-y-3">
        {loading ? (
          <div className="p-8 text-center text-xs text-[#68736C]">Loading history records...</div>
        ) : filteredCases.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-[#E5EAE4] space-y-3 shadow-2xs">
            <div className="w-12 h-12 rounded-full bg-[#EBF3EE] text-[#1B5E3B] flex items-center justify-center mx-auto">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h4 className="font-black text-sm text-[#1C2520]">No Consultations Found</h4>
            <p className="text-xs text-[#68736C] max-w-xs mx-auto">
              You haven't asked any crop queries matching your filter yet.
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/ask')}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Ask Your First Query
            </Button>
          </div>
        ) : (
          filteredCases.map((c) => (
            <Card
              key={c.id}
              interactive
              onClick={() =>
                navigate(c.status === 'needs_more_info' ? `/case/${c.id}/follow-up` : `/case/${c.id}`)
              }
              className="p-4 border-[#E5EAE4] bg-white hover:border-[#1B5E3B]/40 transition-all cursor-pointer space-y-2.5 shadow-2xs"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-black bg-[#EBF3EE] text-[#1B5E3B]">
                  <Sprout className="w-3 h-3 text-[#1B5E3B]" />
                  {c.crop_name || 'Crop Advisory'}
                </span>

                <Badge
                  variant={c.status === 'answered' ? 'success' : 'warning'}
                  size="sm"
                  icon={
                    c.status === 'answered' ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <AlertCircle className="w-3 h-3" />
                    )
                  }
                >
                  {c.status === 'answered' ? 'Answered' : 'Needs Info'}
                </Badge>
              </div>

              <h4 className="font-black text-xs text-[#1C2520] leading-snug">
                {c.title}
              </h4>

              <div className="flex items-center justify-between text-[11px] text-[#68736C] pt-2 border-t border-[#E5EAE4]">
                <span className="flex items-center gap-1 font-medium">
                  <Calendar className="w-3 h-3 text-[#68736C]" />
                  {new Date(c.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
                <span className="font-black text-[#1B5E3B] flex items-center gap-0.5">
                  View Guidance <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
