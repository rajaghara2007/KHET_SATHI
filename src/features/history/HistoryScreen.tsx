import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    SlidersHorizontal,
    Sparkles,
    Globe,
    Bell,
    X,
    ChevronRight,
    CheckCircle2,
    AlertTriangle,
    Clock,
    Sprout,
    Plus,
    ArrowRight,
    ShieldCheck,
} from 'lucide-react';
import { useAppStore } from '../../lib/store';
import { caseService } from '../../services/caseService';

interface HistoryItem {
    id: string;
    type: 'diagnosis' | 'query' | 'report';
    title: string;
    subtitle: string;
    plotName?: string;
    time: string;
    dateGroup: 'Today' | 'Yesterday' | '12 Nov' | 'Older';
    status: string;
    statusVariant: 'moderate' | 'answered' | 'watch' | 'resolved';
    imageUrl?: string;
    cropName: string;
    observation?: string;
    action?: string;
}

const LANGUAGE_LABELS: Record<string, string> = {
    en: 'English',
    hi: 'हिन्दी',
    gu: 'ગુજરાતી',
    mr: 'मराठी',
    pa: 'ਪੰਜਾਬੀ',
    bn: 'বাংলা',
    ta: 'தமிழ்',
    te: 'తెలుగు',
};

const INITIAL_HISTORY_ITEMS: HistoryItem[] = [
    {
        id: 'sigatoka-leaf-spot',
        type: 'diagnosis',
        title: 'Sigatoka Leaf Spot',
        subtitle: 'Plot A • 9:41 AM',
        plotName: 'Plot A',
        time: '9:41 AM',
        dateGroup: 'Today',
        status: 'Moderate',
        statusVariant: 'moderate',
        cropName: 'Banana',
        imageUrl: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=300&q=80',
        observation: 'Early Mycosphyrella musicola foliar lesions with yellow chlorotic halos on 3rd & 4th leaves.',
        action: 'Foliar spray of Propiconazole 25% EC @ 1ml/L + mineral oil sticker in early morning.',
    },
    {
        id: 'mandi-prices-banana',
        type: 'query',
        title: 'Mandi prices for banana?',
        subtitle: '8:15 AM',
        time: '8:15 AM',
        dateGroup: 'Today',
        status: 'Answered',
        statusVariant: 'answered',
        cropName: 'Banana',
        observation: 'Rajkot APMC banana rates quoted at ₹2,150/quintal (up by ₹120) with high local demand.',
        action: 'Harvest matured 80-85% mature bunches within the next 48 hours for premium market realizations.',
    },
    {
        id: 'yellowing-leaves',
        type: 'diagnosis',
        title: 'Yellowing leaves',
        subtitle: 'Plot B • 4:20 PM',
        plotName: 'Plot B',
        time: '4:20 PM',
        dateGroup: 'Yesterday',
        status: 'Watch',
        statusVariant: 'watch',
        cropName: 'Cotton',
        imageUrl: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=300&q=80',
        observation: 'Nitrogen translocating from older leaves, interveinal mild chlorosis observed without pest punctures.',
        action: 'Apply urea top-dressing @ 25kg/acre followed by light irrigation, or 1% 19-19-19 foliar spray.',
    },
    {
        id: 'pseudostem-weevil-check',
        type: 'diagnosis',
        title: 'Pseudostem weevil check',
        subtitle: 'Plot A • 11:05 AM',
        plotName: 'Plot A',
        time: '11:05 AM',
        dateGroup: 'Yesterday',
        status: 'Resolved',
        statusVariant: 'resolved',
        cropName: 'Banana',
        imageUrl: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=300&q=80',
        observation: 'No jelly exudation or larval boring tunnels found on lower pseudo-stem sheath.',
        action: 'Maintain clean field sanitation and keep pheromone Cosmolure traps @ 4 per acre for continuous monitoring.',
    },
    {
        id: 'panama-wilt-query',
        type: 'query',
        title: 'Panama wilt query',
        subtitle: '12 Nov',
        time: '12 Nov',
        dateGroup: '12 Nov',
        status: 'Resolved',
        statusVariant: 'resolved',
        cropName: 'Banana',
        observation: 'Verified resistance guidelines for Fusarium oxysporum f. sp. cubense Race 1 vs Tropical Race 4.',
        action: 'Drench root zone with Trichoderma viride @ 50g/plant with farmyard manure as proactive biological shield.',
    },
];

export const HistoryScreen: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { language, setIsLangModalOpen, userProfile } = useAppStore();

    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilterTab, setActiveFilterTab] = useState<'all' | 'diagnoses' | 'queries' | 'reports'>('all');
    const [selectedPlot, setSelectedPlot] = useState<string>('all');
    const [showFilterDrawer, setShowFilterDrawer] = useState(false);
    const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
    const [items, setItems] = useState<HistoryItem[]>(INITIAL_HISTORY_ITEMS);

    // Load custom cases created by the user and merge into history
    useEffect(() => {
        const loadDynamicCases = async () => {
            try {
                const userId = userProfile?.id || 'demo-user-1';
                const dynamicCases = await caseService.getCases(userId);
                if (dynamicCases && dynamicCases.length > 0) {
                    const mapped: HistoryItem[] = dynamicCases.map((c) => ({
                        id: c.id,
                        type: c.crop_id ? 'diagnosis' : 'query',
                        title: c.title,
                        subtitle: `${c.crop_name || 'Crop'} • ${new Date(c.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
                        plotName: 'Plot A',
                        time: new Date(c.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        dateGroup: 'Today',
                        status: c.status === 'answered' ? 'Resolved' : 'Watch',
                        statusVariant: c.status === 'answered' ? 'resolved' : 'watch',
                        cropName: c.crop_name || 'Banana',
                        observation: 'Uploaded crop symptom observation processed by Gemini Agricultural AI.',
                        action: 'Review detailed ICAR treatment steps and dosage guidelines.',
                    }));

                    // Avoid duplicating items already in initial list
                    const existingIds = new Set(INITIAL_HISTORY_ITEMS.map((i) => i.id));
                    const newItems = mapped.filter((m) => !existingIds.has(m.id));
                    setItems([...newItems, ...INITIAL_HISTORY_ITEMS]);
                }
            } catch (e) {
                console.error('Failed to load user cases', e);
            }
        };

        loadDynamicCases();
    }, [userProfile?.id]);

    // Filter items based on search query, filter tabs, and plot filter
    const filteredItems = items.filter((item) => {
        // 1. Search Query
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
            query === '' ||
            item.title.toLowerCase().includes(query) ||
            item.subtitle.toLowerCase().includes(query) ||
            item.cropName.toLowerCase().includes(query) ||
            (item.plotName && item.plotName.toLowerCase().includes(query));

        // 2. Filter Tab
        let matchesTab = true;
        if (activeFilterTab === 'diagnoses') {
            matchesTab = item.type === 'diagnosis';
        } else if (activeFilterTab === 'queries') {
            matchesTab = item.type === 'query';
        } else if (activeFilterTab === 'reports') {
            matchesTab = item.type === 'report';
        }

        // 3. Plot Filter
        const matchesPlot = selectedPlot === 'all' || item.plotName === selectedPlot;

        return matchesSearch && matchesTab && matchesPlot;
    });

    // Group filtered items by dateGroup in order: Today, Yesterday, 12 Nov, Older
    const dateGroups: Array<'Today' | 'Yesterday' | '12 Nov' | 'Older'> = [
        'Today',
        'Yesterday',
        '12 Nov',
        'Older',
    ];

    const groupedItems = dateGroups.map((group) => ({
        group,
        items: filteredItems.filter((i) => i.dateGroup === group),
    })).filter((g) => g.items.length > 0);

    return (
        <div className="flex-1 pb-24 bg-[#F8F9F5] min-h-[100dvh]">
            <div className="px-4 pt-3.5 space-y-3.5">
                {/* 1. Top Header matching mockup */}
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-black text-[#14472C] tracking-tight">
                        History
                    </h1>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setIsLangModalOpen(true)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#E5EAE4] text-[#14472C] text-xs font-bold hover:bg-white active:bg-[#EBF3EE] transition-colors cursor-pointer shadow-2xs"
                        >
                            <Globe className="w-3.5 h-3.5 text-[#2E8B57]" />
                            <span>{LANGUAGE_LABELS[language] || 'हिन्दी'}</span>
                        </button>

                        <button
                            onClick={() => navigate('/dashboard')}
                            aria-label="Notifications"
                            className="relative p-2 rounded-full bg-white/90 backdrop-blur-xs border border-[#E5EAE4] text-[#1C2520] hover:bg-white active:bg-gray-100 transition-colors cursor-pointer shadow-2xs"
                        >
                            <Bell className="w-4 h-4 text-[#1C2520]" />
                            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#E9A23B] ring-2 ring-white" />
                        </button>
                    </div>
                </div>

                {/* 2. Search & Filter Bar */}
                <div className="relative flex items-center bg-white border border-[#E5EAE4] rounded-2xl px-3.5 py-2.5 shadow-2xs focus-within:border-[#1B5E3B] transition-colors">
                    <Search className="w-4 h-4 text-[#68736C] shrink-0 mr-2.5" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search diagnoses and queries"
                        className="w-full bg-transparent text-xs font-medium text-[#1C2520] placeholder:text-[#9CA3AF] focus:outline-none"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="p-1 text-gray-400 hover:text-gray-600 mr-1.5 cursor-pointer"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    )}
                    <button
                        onClick={() => setShowFilterDrawer(!showFilterDrawer)}
                        aria-label="Filter"
                        className={`p-1 transition-colors cursor-pointer rounded-md ${selectedPlot !== 'all' || showFilterDrawer
                            ? 'text-[#1B5E3B] bg-[#EBF3EE]'
                            : 'text-[#68736C] hover:text-[#1C2520]'
                            }`}
                    >
                        <SlidersHorizontal className="w-4 h-4" />
                    </button>
                </div>

                {/* Plot Filter Drawer/Dropdown (Toggled by slider icon) */}
                {showFilterDrawer && (
                    <div className="p-3 bg-white rounded-2xl border border-[#E5EAE4] shadow-xs space-y-2 animate-in fade-in">
                        <div className="flex items-center justify-between text-xs">
                            <span className="font-extrabold text-[#1C2520]">Filter by Plot:</span>
                            <button
                                onClick={() => setSelectedPlot('all')}
                                className="text-[11px] font-bold text-[#1B5E3B] hover:underline cursor-pointer"
                            >
                                Reset
                            </button>
                        </div>
                        <div className="flex gap-1.5 flex-wrap">
                            {['all', 'Plot A', 'Plot B', 'North Field'].map((plot) => (
                                <button
                                    key={plot}
                                    onClick={() => {
                                        setSelectedPlot(plot);
                                        setShowFilterDrawer(false);
                                    }}
                                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${selectedPlot === plot
                                        ? 'bg-[#1B5E3B] text-white shadow-2xs'
                                        : 'bg-[#F8F9F5] border border-[#E5EAE4] text-[#68736C] hover:bg-gray-100'
                                        }`}
                                >
                                    {plot === 'all' ? 'All Plots' : plot}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* 3. Category Filter Pills Row matching mockup */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                    {[
                        { id: 'all', label: 'All' },
                        { id: 'diagnoses', label: 'Diagnoses' },
                        { id: 'queries', label: 'Queries' },
                        { id: 'reports', label: 'Reports' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveFilterTab(tab.id as any)}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shadow-2xs ${activeFilterTab === tab.id
                                ? 'bg-[#1B5E3B] text-white shadow-xs'
                                : 'bg-white border border-[#E5EAE4] text-[#1C2520] hover:bg-gray-50'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* 4. Timeline Groups */}
                {groupedItems.length === 0 ? (
                    <div className="p-8 text-center bg-white rounded-3xl border border-[#E5EAE4] space-y-3 shadow-2xs mt-4">
                        <div className="w-12 h-12 rounded-full bg-[#EBF3EE] text-[#1B5E3B] flex items-center justify-center mx-auto">
                            <Search className="w-6 h-6" />
                        </div>
                        <h4 className="font-black text-sm text-[#1C2520]">No Records Found</h4>
                        <p className="text-xs text-[#68736C] max-w-xs mx-auto">
                            No advisory or diagnosis records match your search or filter.
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setActiveFilterTab('all');
                                setSelectedPlot('all');
                            }}
                            className="px-4 py-2 bg-[#1B5E3B] text-white rounded-xl text-xs font-bold hover:bg-[#14472C] transition-colors cursor-pointer"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    groupedItems.map(({ group, items }) => (
                        <div key={group} className="space-y-2">
                            <h3 className="text-xs font-semibold text-[#68736C] px-1 pt-1">
                                {group}
                            </h3>

                            <div className="space-y-2.5">
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        onClick={() => setSelectedItem(item)}
                                        className="bg-white rounded-2xl border border-[#E5EAE4] p-3 shadow-2xs hover:border-[#1B5E3B]/40 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-between gap-3"
                                    >
                                        {/* Left: Thumbnail or Green Sparkle Icon */}
                                        {item.type === 'diagnosis' && item.imageUrl ? (
                                            <img
                                                src={item.imageUrl}
                                                alt={item.title}
                                                className="w-13 h-13 rounded-2xl object-cover border border-[#E5EAE4] shrink-0"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-full bg-[#417B5A] text-white flex items-center justify-center shrink-0 shadow-2xs">
                                                <Sparkles className="w-5 h-5 text-white" />
                                            </div>
                                        )}

                                        {/* Middle: Title & Subtitle */}
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-black text-sm text-[#1C2520] truncate">
                                                {item.title}
                                            </h4>
                                            <p className="text-xs text-[#68736C] font-medium mt-0.5 truncate">
                                                {item.subtitle}
                                            </p>
                                        </div>

                                        {/* Right: Status Badge matching mockup styling */}
                                        <div className="shrink-0">
                                            {item.statusVariant === 'moderate' && (
                                                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FDF2F0] text-[#D9534F] border border-[#F5C2B9]">
                                                    {item.status}
                                                </span>
                                            )}

                                            {item.statusVariant === 'answered' && (
                                                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EAF5EE] text-[#1B5E3B] border border-[#CDE5D6]">
                                                    {item.status}
                                                </span>
                                            )}

                                            {item.statusVariant === 'watch' && (
                                                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FEF8EC] text-[#D97706] border border-[#FDE68A]">
                                                    {item.status}
                                                </span>
                                            )}

                                            {item.statusVariant === 'resolved' && (
                                                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EAF5EE] text-[#1B5E3B] border border-[#CDE5D6]">
                                                    {item.status}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Detail Modal / Drawer when a history item is tapped */}
            {selectedItem && (
                <div className="fixed inset-0 max-w-[390px] mx-auto z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 animate-in fade-in">
                    <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-4 border border-[#E5EAE4]">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                {selectedItem.type === 'diagnosis' && selectedItem.imageUrl ? (
                                    <img
                                        src={selectedItem.imageUrl}
                                        alt={selectedItem.title}
                                        className="w-12 h-12 rounded-2xl object-cover border border-[#E5EAE4]"
                                    />
                                ) : (
                                    <div className="w-12 h-12 rounded-full bg-[#417B5A] text-white flex items-center justify-center">
                                        <Sparkles className="w-5 h-5 text-white" />
                                    </div>
                                )}
                                <div>
                                    <h4 className="font-black text-sm text-[#1C2520]">
                                        {selectedItem.title}
                                    </h4>
                                    <p className="text-xs text-[#68736C]">
                                        {selectedItem.subtitle}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => setSelectedItem(null)}
                                className="p-1 rounded-full text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Observations */}
                        <div className="p-3.5 rounded-2xl bg-[#F8F9F5] border border-[#E5EAE4] space-y-1.5 text-xs">
                            <span className="text-[10px] font-black uppercase text-[#68736C] tracking-wider block">
                                ICAR Agronomist Observation
                            </span>
                            <p className="text-[#1C2520] font-medium leading-relaxed">
                                {selectedItem.observation}
                            </p>
                        </div>

                        {/* Recommended Action */}
                        <div className="p-3.5 rounded-2xl bg-[#EAF5EE] border border-[#CDE5D6] space-y-1.5 text-xs">
                            <div className="flex items-center gap-1.5 text-[#1B5E3B] font-bold">
                                <ShieldCheck className="w-4 h-4 text-[#1B5E3B]" />
                                <span>Recommended Action</span>
                            </div>
                            <p className="text-[#14472C] font-semibold leading-relaxed">
                                {selectedItem.action}
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-2 pt-1">
                            <button
                                onClick={() => {
                                    setSelectedItem(null);
                                    navigate('/ask');
                                }}
                                className="py-2.5 rounded-xl bg-[#1B5E3B] text-white font-black text-xs hover:bg-[#14472C] transition-colors cursor-pointer flex items-center justify-center gap-1"
                            >
                                <span>Follow-up</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </button>

                            <button
                                onClick={() => setSelectedItem(null)}
                                className="py-2.5 rounded-xl bg-white border border-[#E5EAE4] text-[#1C2520] font-black text-xs hover:bg-gray-50 transition-colors cursor-pointer"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

