import AuthAurora from '@/components/auth-aurora';
import { login, logout } from '@/routes';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const TYPE_LABELS: Record<string, string> = {
    penuh_waktu: 'Purna Waktu',
    paruh_waktu: 'Paruh Waktu',
    kontrak: 'Kontrak',
    magang: 'Magang',
};

const MODE_LABELS: Record<string, string> = {
    ditempat: 'Di Tempat',
    jarak_jauh: 'Jarak Jauh',
    hybrid: 'Hybrid',
};

const TYPES = Object.entries(TYPE_LABELS);
const MODES = Object.entries(MODE_LABELS);

export default function Welcome() {
    const { auth, jobListings, filters } = usePage<{
        auth: { user: { name: string } | null };
        jobListings: Array<{
            id: number;
            title: string;
            company_name: string;
            company_logo: string | null;
            location: string | null;
            type: string;
            mode: string;
            description: string;
            created_at: string;
            deadline: string | null;
        }>;
        filters: { keyword: string | null; type: string | null; mode: string | null };
    }>().props;

    const [keyword, setKeyword] = useState(filters.keyword ?? '');

    useEffect(() => {
        const timer = setTimeout(() => {
            router.get('/', {
                ...(keyword ? { keyword } : {}),
                ...(filters.type ? { type: filters.type } : {}),
                ...(filters.mode ? { mode: filters.mode } : {}),
            }, { preserveState: true, replace: true });
        }, 400);
        return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [keyword]);

    function setFilter(key: 'type' | 'mode', value: string) {
        const next = filters[key] === value ? null : value;
        router.get('/', {
            ...(keyword ? { keyword } : {}),
            ...(filters.type ? { type: filters.type } : {}),
            ...(filters.mode ? { mode: filters.mode } : {}),
            [key]: next ?? undefined,
        }, { preserveState: true, replace: true });
    }

    function clearAll() {
        setKeyword('');
        router.get('/', {}, { preserveState: true, replace: true });
    }

    const hasFilters = keyword || filters.type || filters.mode;

    return (
        <>
            <Head title="CareerHub — Lowongan Kerja & Magang" />

            {/* Aurora Background */}
            <AuthAurora />

            <div className="relative z-10 min-h-screen" style={{ background: 'transparent' }}>
                {/* Nav */}
                <nav
                    className="flex items-center justify-between px-12 py-7 max-md:px-6"
                >
                    <div
                        className="text-xl font-medium"
                        style={{ fontFamily: "'Fraunces', serif", color: '#20212B' }}
                    >
                        CareerHub
                    </div>

                    <div className="flex items-center gap-3">
                        {auth.user ? (
                            <>
                                <span
                                    className="rounded-full px-5 py-2.5 text-sm font-medium"
                                    style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(12px)', color: '#20212B', border: '1px solid rgba(32,33,43,0.10)' }}
                                >
                                    {auth.user.name}
                                </span>
                                <form onSubmit={(e) => { e.preventDefault(); router.post(logout()); }}>
                                    <button
                                        type="submit"
                                        className="rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:scale-105"
                                        style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(12px)', color: '#991b1b', border: '1px solid rgba(32,33,43,0.10)' }}
                                    >
                                        Keluar
                                    </button>
                                </form>
                            </>
                        ) : (
                            <Link
                                href={login()}
                                className="rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:scale-105"
                                style={{ background: '#20212B', color: '#ffffff' }}
                            >
                                Masuk
                            </Link>
                        )}
                    </div>
                </nav>

                {/* Hero + Content */}
                <main className="flex flex-col items-center px-6 pb-24">
                    {/* Hero Headline */}
                    <div className="mb-10 text-center">
                        <p
                            className="mb-4 text-xs uppercase tracking-[0.18em]"
                            style={{ color: 'rgba(87,87,97,1)' }}
                        >
                            CareerHub Indonesia
                        </p>
                        <h1
                            className="mb-6 text-5xl font-medium leading-[1.08] max-md:text-4xl"
                            style={{
                                fontFamily: "'Fraunces', serif",
                                color: '#20212B',
                                letterSpacing: '-0.01em',
                                maxWidth: '16ch',
                                margin: '0 auto 24px',
                            }}
                        >
                            Work that grows with you.
                        </h1>
                        <p
                            className="mb-10 text-base leading-[1.6]"
                            style={{ color: 'rgba(87,87,97,1)', maxWidth: '42ch', margin: '0 auto 40px' }}
                        >
                            Temukan lowongan kerja dan magang terbaik — semua di satu tempat yang tenang dan fokus.
                        </p>

                        {/* Search Bar */}
                        <div
                            className="flex items-center gap-2"
                            style={{
                                background: 'rgba(255,255,255,0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(32,33,43,0.10)',
                                borderRadius: '999px',
                                padding: '8px 8px 8px 22px',
                                width: 'min(520px, 90vw)',
                                boxShadow: '0 12px 32px rgba(32,33,43,0.06)',
                            }}
                        >
                            <Search size={16} style={{ color: 'rgba(32,33,43,0.4)', flexShrink: 0 }} />
                            <input
                                type="text"
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                placeholder="Cari judul, perusahaan, atau lokasi..."
                                className="flex-1 border-none outline-none bg-transparent text-sm"
                                style={{ color: '#20212B', fontFamily: 'inherit' }}
                            />
                            {keyword && (
                                <button
                                    type="button"
                                    onClick={() => setKeyword('')}
                                    className="flex-shrink-0"
                                    style={{ color: 'rgba(32,33,43,0.4)' }}
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Filters */}
                    <div
                        className="mb-8 flex flex-wrap items-center justify-center gap-3"
                    >
                        <span className="text-xs font-semibold uppercase" style={{ color: 'rgba(87,87,97,1)', letterSpacing: '0.1em' }}>
                            Tipe
                        </span>
                        {TYPES.map(([value, label]) => {
                            const active = filters.type === value;
                            return (
                                <button
                                    key={value}
                                    onClick={() => setFilter('type', value)}
                                    className="rounded-full px-4 py-2 text-xs font-medium transition-all"
                                    style={
                                        active
                                                                    ? { background: '#20212B', color: '#ffffff', border: '1px solid #20212B' }
                                                                    : { background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(12px)', color: '#20212B', border: '1px solid rgba(32,33,43,0.10)' }
                                                            }
                                >
                                    {label}
                                </button>
                            );
                        })}
                        <span className="text-xs font-semibold uppercase" style={{ color: 'rgba(87,87,97,1)', letterSpacing: '0.1em' }}>
                            Mode
                        </span>
                        {MODES.map(([value, label]) => {
                            const active = filters.mode === value;
                            return (
                                <button
                                    key={value}
                                    onClick={() => setFilter('mode', value)}
                                    className="rounded-full px-4 py-2 text-xs font-medium transition-all"
                                    style={
                                        active
                                                                    ? { background: '#20212B', color: '#ffffff', border: '1px solid #20212B' }
                                                                    : { background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(12px)', color: '#20212B', border: '1px solid rgba(32,33,43,0.10)' }
                                                            }
                                >
                                    {label}
                                </button>
                            );
                        })}
                        {hasFilters && (
                            <button
                                onClick={clearAll}
                                className="text-xs transition-opacity hover:opacity-70"
                                style={{ color: 'rgba(87,87,97,1)' }}
                            >
                                Hapus filter
                            </button>
                        )}
                    </div>

                    {/* Results Count */}
                    <p className="mb-6 text-xs" style={{ color: 'rgba(87,87,97,1)' }}>
                        {jobListings.length} lowongan ditemukan
                    </p>

                    {/* Job Cards */}
                    {jobListings.length === 0 ? (
                        <div
                            className="w-full rounded-2xl border py-20 text-center max-w-2xl"
                            style={{
                                background: 'rgba(255,255,255,0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(32,33,43,0.10)',
                            }}
                        >
                            <p className="text-sm font-medium" style={{ color: '#20212B' }}>
                                Tidak ada lowongan ditemukan
                            </p>
                            <p className="mt-1 text-xs" style={{ color: 'rgba(87,87,97,1)' }}>
                                Coba ubah kata kunci atau filter lain
                            </p>
                        </div>
                    ) : (
                        <div className="grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-2">
                            {jobListings.map((job) => (
                                <Link
                                    key={job.id}
                                    href={`/lowongan/${job.id}`}
                                    className="block rounded-2xl border p-5 transition-all hover:scale-[1.02] hover:shadow-lg"
                                    style={{
                                        background: 'rgba(255,255,255,0.7)',
                                        backdropFilter: 'blur(12px)',
                                        border: '1px solid rgba(32,33,43,0.10)',
                                        borderTop: '3px solid #20212B',
                                    }}
                                >
                                    {/* Header */}
                                    <div className="mb-4 flex items-start gap-3">
                                        <div
                                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                                            style={{ background: 'rgba(138,203,136,0.3)', color: '#20212B' }}
                                        >
                                            {job.company_logo ? (
                                                <img src={job.company_logo} alt={job.company_name} className="h-full w-full rounded-lg object-cover" />
                                            ) : (
                                                job.company_name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate text-sm font-semibold" style={{ color: '#20212B' }}>{job.title}</h3>
                                            <p className="truncate text-xs" style={{ color: 'rgba(87,87,97,1)' }}>{job.company_name}</p>
                                        </div>
                                    </div>

                                    {/* Tags */}
                                    <div className="mb-4 flex flex-wrap gap-2">
                                        {job.location && (
                                            <span
                                                className="rounded-full px-3 py-1 text-xs font-medium"
                                                style={{ background: 'rgba(138,203,136,0.2)', color: '#20212B' }}
                                            >
                                                {job.location}
                                            </span>
                                        )}
                                        <span
                                            className="rounded-full px-3 py-1 text-xs font-medium"
                                            style={{ background: 'rgba(255,191,70,0.2)', color: '#20212B' }}
                                        >
                                            {MODE_LABELS[job.mode] ?? job.mode}
                                        </span>
                                        <span
                                            className="rounded-full px-3 py-1 text-xs font-medium"
                                            style={{ background: 'rgba(87,87,97,0.1)', color: '#20212B' }}
                                        >
                                            {TYPE_LABELS[job.type] ?? job.type}
                                        </span>
                                    </div>

                                    {/* Deskripsi */}
                                    <p
                                        className="mb-4 line-clamp-2 text-xs leading-relaxed"
                                        style={{ color: 'rgba(87,87,97,1)' }}
                                    >
                                        {job.description}
                                    </p>

                                    {/* Footer */}
                                    <div
                                        className="flex items-center justify-between text-xs"
                                        style={{ borderTop: '1px solid rgba(32,33,43,0.08)', paddingTop: '12px', color: 'rgba(87,87,97,1)' }}
                                    >
                                        <span>
                                            {new Date(job.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </span>
                                        {job.deadline && (
                                            <span style={{ color: '#b45309' }}>
                                                Sampai {new Date(job.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}
