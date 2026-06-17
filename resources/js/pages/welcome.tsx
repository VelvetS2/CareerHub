import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { login, logout } from '@/routes';
import { LogOut, Search, X } from 'lucide-react';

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
            status: string;
        }>;
        filters: { keyword: string | null; type: string | null; mode: string | null };
    }>().props;

    const [keyword, setKeyword] = useState(filters.keyword ?? '');

    // Debounce keyword -> navigate after 400ms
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
        const current = filters[key];
        const next = current === value ? null : value;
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

            <div className="min-h-screen" style={{ background: '#f8fafb' }}>
                {/* Navbar */}
                <header
                    className="sticky top-0 z-50 border-b bg-white px-6 py-4"
                    style={{ borderColor: '#e5eaee' }}
                >
                    <div className="mx-auto flex max-w-5xl items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div
                                className="flex size-9 items-center justify-center rounded-md"
                                style={{ background: '#0d7a6e' }}
                            >
                                <svg
                                    viewBox="0 0 40 42"
                                    className="size-5 fill-current text-white"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M17.2 5.63325L8.6 0.855469L0 5.63325V32.1434L16.2 41.1434L32.4 32.1434V23.699L40 19.4767V9.85547L31.4 5.07769L22.8 9.85547V18.2999L17.2 21.411V5.63325ZM38 18.2999L32.4 21.411V15.2545L38 12.1434V18.2999ZM36.9409 10.4439L31.4 13.5221L25.8591 10.4439L31.4 7.36561L36.9409 10.4439ZM24.8 18.2999V12.1434L30.4 15.2545V21.411L24.8 18.2999ZM23.8 20.0323L29.3409 23.1105L16.2 30.411L10.6591 27.3328L23.8 20.0323ZM7.6 27.9212L15.2 32.1434V38.2999L2 30.9666V7.92116L7.6 11.0323V27.9212ZM8.6 9.29991L3.05913 6.22165L8.6 3.14339L14.1409 6.22165L8.6 9.29991ZM30.4 24.8101L17.2 32.1434V38.2999L30.4 30.9666V24.8101ZM9.6 11.0323L15.2 7.92117V22.5221L9.6 25.6333V11.0323Z" />
                                </svg>
                            </div>
                            <span className="text-base font-semibold" style={{ color: '#1a1f2e' }}>
                                CareerHub
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            {auth.user ? (
                                <>
                                    <span
                                        className="rounded-md px-4 py-1.5 text-sm font-medium"
                                        style={{ background: '#e6f4f2', color: '#0d7a6e' }}
                                    >
                                        {auth.user.name}
                                    </span>
                                    <form
                                        onSubmit={(e) => { e.preventDefault(); router.post(logout()); }}
                                    >
                                        <button
                                            type="submit"
                                            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:opacity-80"
                                            style={{ background: '#fee2e2', color: '#991b1b' }}
                                        >
                                            <LogOut size={14} />
                                            Keluar
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <Link
                                    href={login()}
                                    className="rounded-md px-4 py-1.5 text-sm font-medium text-white transition-colors hover:opacity-90"
                                    style={{ background: '#0d7a6e' }}
                                >
                                    Masuk
                                </Link>
                            )}
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-5xl px-6 py-8">
                    {/* Judul & Search */}
                    <div className="mb-6">
                        <h1
                            className="mb-1 text-2xl font-bold"
                            style={{ fontFamily: "'DM Serif Display', serif", color: '#1a1f2e' }}
                        >
                            Temukan Lowongan Impian Anda
                        </h1>
                        <p className="mb-5 text-sm" style={{ color: '#6b7280' }}>
                            Jelajahi lowongan kerja dan magang terbaik untuk mahasiswa
                        </p>

                        {/* Search Bar */}
                        <div className="relative max-w-xl">
                            <Search
                                className="absolute left-3 top-1/2 -translate-y-1/2"
                                size={16}
                                style={{ color: '#9ca3af' }}
                            />
                            <input
                                type="text"
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                placeholder="Cari judul, perusahaan, atau lokasi..."
                                className="w-full rounded-lg border py-2.5 pl-10 pr-10 text-sm outline-none transition-shadow focus:ring-2"
                                style={{
                                    borderColor: '#e5eaee',
                                    background: '#ffffff',
                                    color: '#1a1f2e',
                                    '--tw-ring-color': '#0d7a6e',
                                } as React.CSSProperties}
                            />
                            {keyword && (
                                <button
                                    type="button"
                                    onClick={() => setKeyword('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2"
                                    style={{ color: '#9ca3af' }}
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Filter Section */}
                    <div className="mb-6 flex flex-col gap-3">
                        {/* Filter Tipe */}
                        <div className="flex items-center gap-3">
                            <span className="w-20 shrink-0 text-xs font-semibold" style={{ color: '#6b7280' }}>
                                TIPE
                            </span>
                            <div className="flex flex-wrap gap-2">
                                {TYPES.map(([value, label]) => {
                                    const active = filters.type === value;
                                    return (
                                        <button
                                            key={value}
                                            onClick={() => setFilter('type', value)}
                                            className="rounded-md px-3 py-1.5 text-xs font-medium transition-all"
                                            style={
                                                active
                                                    ? { background: '#0d7a6e', color: '#ffffff', border: '1px solid #0d7a6e' }
                                                    : { background: '#ffffff', color: '#374151', border: '1px solid #e5eaee' }
                                            }
                                        >
                                            {label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Filter Mode */}
                        <div className="flex items-center gap-3">
                            <span className="w-20 shrink-0 text-xs font-semibold" style={{ color: '#6b7280' }}>
                                MODE
                            </span>
                            <div className="flex flex-wrap gap-2">
                                {MODES.map(([value, label]) => {
                                    const active = filters.mode === value;
                                    return (
                                        <button
                                            key={value}
                                            onClick={() => setFilter('mode', value)}
                                            className="rounded-md px-3 py-1.5 text-xs font-medium transition-all"
                                            style={
                                                active
                                                    ? { background: '#0d7a6e', color: '#ffffff', border: '1px solid #0d7a6e' }
                                                    : { background: '#ffffff', color: '#374151', border: '1px solid #e5eaee' }
                                            }
                                        >
                                            {label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Clear All */}
                        {hasFilters && (
                            <button
                                onClick={clearAll}
                                className="self-start rounded-md px-3 py-1 text-xs transition-colors hover:underline"
                                style={{ color: '#0d7a6e' }}
                            >
                                Hapus semua filter
                            </button>
                        )}
                    </div>

                    {/* Results Count */}
                    <p className="mb-4 text-xs" style={{ color: '#6b7280' }}>
                        Menampilkan {jobListings.length} lowongan
                        {hasFilters && ' sesuai filter'}
                    </p>

                    {/* Job Listing Cards */}
                    {jobListings.length === 0 ? (
                        <div
                            className="rounded-xl border py-16 text-center"
                            style={{ borderColor: '#e5eaee', background: '#ffffff' }}
                        >
                            <p className="mb-2 text-sm font-medium" style={{ color: '#374151' }}>
                                Tidak ada lowongan ditemukan
                            </p>
                            <p className="text-xs" style={{ color: '#6b7280' }}>
                                Coba ubah kata kunci atau hapus filter
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2">
                            {jobListings.map((job) => (
                                <Link
                                    key={job.id}
                                    href={`/lowongan/${job.id}`}
                                    className="block rounded-xl border p-5 transition-shadow hover:shadow-md"
                                    style={{
                                        borderColor: '#e5eaee',
                                        background: '#ffffff',
                                        borderLeft: '4px solid #0d7a6e',
                                    }}
                                >
                                    {/* Header: Logo + Info */}
                                    <div className="mb-3 flex items-start gap-3">
                                        <div
                                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                                            style={{ background: '#e6f4f2', color: '#0d7a6e' }}
                                        >
                                            {job.company_logo ? (
                                                <img
                                                    src={job.company_logo}
                                                    alt={job.company_name}
                                                    className="h-full w-full rounded-lg object-cover"
                                                />
                                            ) : (
                                                job.company_name
                                                    .split(' ')
                                                    .slice(0, 2)
                                                    .map((w) => w[0])
                                                    .join('')
                                                    .toUpperCase()
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="mb-0.5 truncate text-sm font-semibold" style={{ color: '#1a1f2e' }}>
                                                {job.title}
                                            </h3>
                                            <p className="truncate text-xs" style={{ color: '#6b7280' }}>
                                                {job.company_name}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Meta: Lokasi + Mode + Tipe */}
                                    <div className="mb-3 flex flex-wrap gap-2">
                                        {job.location && (
                                            <span
                                                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium"
                                                style={{
                                                    border: '1px solid #0d7a6e',
                                                    color: '#0d7a6e',
                                                    background: '#e6f4f2',
                                                }}
                                            >
                                                <svg viewBox="0 0 24 24" className="size-3 fill-current">
                                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                                </svg>
                                                {job.location}
                                            </span>
                                        )}
                                        <span
                                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium"
                                            style={{
                                                border: '1px solid #0d7a6e',
                                                color: '#0d7a6e',
                                                background: '#e6f4f2',
                                            }}
                                        >
                                            {MODE_LABELS[job.mode] ?? job.mode}
                                        </span>
                                        <span
                                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium"
                                            style={{
                                                border: '1px solid #0d7a6e',
                                                color: '#0d7a6e',
                                                background: '#e6f4f2',
                                            }}
                                        >
                                            {TYPE_LABELS[job.type] ?? job.type}
                                        </span>
                                    </div>

                                    {/* Deskripsi */}
                                    <p
                                        className="mb-3 line-clamp-2 text-xs"
                                        style={{ color: '#6b7280', lineHeight: 1.6 }}
                                    >
                                        {job.description}
                                    </p>

                                    {/* Footer: Tanggal */}
                                    <div
                                        className="flex items-center justify-between border-t pt-3 text-xs"
                                        style={{ borderColor: '#e5eaee' }}
                                    >
                                        <span style={{ color: '#6b7280' }}>
                                            Diposting: {new Date(job.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </span>
                                        {job.deadline && (
                                            <span style={{ color: '#92400e' }}>
                                                Batas: {new Date(job.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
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
