import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { ArrowLeft, Plus, Search, X } from 'lucide-react';
import DashboardHeader from '@/components/dashboard-header';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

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

export default function Dashboard() {
    const { auth, jobListings, filters } = usePage<{
        auth: { user: { name: string; role: string } | null };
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
    const [dialogOpen, setDialogOpen] = useState(false);

    // Form state
    const [form, setForm] = useState({
        title: '',
        company_name: '',
        location: '',
        type: 'penuh_waktu',
        mode: 'ditempat',
        salary: '',
        deadline: '',
        description: '',
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            router.get('/dashboard', {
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
        router.get('/dashboard', {
            ...(keyword ? { keyword } : {}),
            ...(filters.type ? { type: filters.type } : {}),
            ...(filters.mode ? { mode: filters.mode } : {}),
            [key]: next ?? undefined,
        }, { preserveState: true, replace: true });
    }

    function clearAll() {
        setKeyword('');
        router.get('/dashboard', {}, { preserveState: true, replace: true });
    }

    function handleFormChange(field: string, value: string) {
        setForm((prev) => ({ ...prev, [field]: value }));
    }

    function submitForm(e: React.FormEvent) {
        e.preventDefault();
        router.post('/lowongan', form, {
            onSuccess: () => {
                setDialogOpen(false);
                setForm({
                    title: '',
                    company_name: '',
                    location: '',
                    type: 'penuh_waktu',
                    mode: 'ditempat',
                    salary: '',
                    deadline: '',
                    description: '',
                });
                router.reload({ only: ['jobListings'] });
            },
        });
    }

    const hasFilters = keyword || filters.type || filters.mode;
    const isAdmin = auth.user?.role === 'admin';

    return (
        <>
            <Head title="Dashboard — CareerHub" />

            <div className="min-h-screen" style={{ background: '#f8fafb' }}>
                <DashboardHeader userName={auth.user?.name ?? ''} />

                <main className="mx-auto max-w-5xl px-6 py-8">
                    {/* Header Row */}
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1
                                className="mb-1 text-2xl font-bold"
                                style={{ fontFamily: "'DM Serif Display', serif", color: '#1a1f2e' }}
                            >
                                Dashboard
                            </h1>
                            <p className="text-sm" style={{ color: '#6b7280' }}>
                                Kelola lowongan kerja dan magang
                            </p>
                        </div>
                        {isAdmin && (
                            <button
                                type="button"
                                onClick={() => setDialogOpen(true)}
                                className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                                style={{ background: '#0d7a6e' }}
                            >
                                <Plus size={16} />
                                Tambah Lowongan
                            </button>
                        )}
                    </div>

                    {/* Search Bar */}
                    <div className="mb-6 relative max-w-xl">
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

                    {/* Filter Section */}
                    <div className="mb-6 flex flex-col gap-3">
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
                                    href={isAdmin ? `/admin/lowongan/${job.id}` : `/lowongan/${job.id}`}
                                    className="block rounded-xl border p-5 transition-shadow hover:shadow-md"
                                    style={{
                                        borderColor: '#e5eaee',
                                        background: '#ffffff',
                                        borderLeft: '4px solid #0d7a6e',
                                    }}
                                >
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

                                    <div className="mb-3 flex flex-wrap gap-2">
                                        {job.location && (
                                            <span
                                                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium"
                                                style={{ border: '1px solid #0d7a6e', color: '#0d7a6e', background: '#e6f4f2' }}
                                            >
                                                <svg viewBox="0 0 24 24" className="size-3 fill-current">
                                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                                </svg>
                                                {job.location}
                                            </span>
                                        )}
                                        <span
                                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium"
                                            style={{ border: '1px solid #0d7a6e', color: '#0d7a6e', background: '#e6f4f2' }}
                                        >
                                            {MODE_LABELS[job.mode] ?? job.mode}
                                        </span>
                                        <span
                                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium"
                                            style={{ border: '1px solid #0d7a6e', color: '#0d7a6e', background: '#e6f4f2' }}
                                        >
                                            {TYPE_LABELS[job.type] ?? job.type}
                                        </span>
                                    </div>

                                    <p
                                        className="mb-3 line-clamp-2 text-xs"
                                        style={{ color: '#6b7280', lineHeight: 1.6 }}
                                    >
                                        {job.description}
                                    </p>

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

            {/* Dialog Tambah Lowongan */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent
                    className="max-h-[90vh] overflow-y-auto"
                    style={{ maxWidth: '560px' }}
                >
                    <DialogHeader>
                        <DialogTitle style={{ fontFamily: "'DM Serif Display', serif", color: '#1a1f2e' }}>
                            Tambah Lowongan Baru
                        </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={submitForm} className="grid gap-4">
                        {/* Judul */}
                        <div className="grid gap-2">
                            <Label style={{ fontSize: '13px', fontWeight: 600, color: '#1a1f2e' }}>
                                Judul Lowongan
                            </Label>
                            <Input
                                value={form.title}
                                onChange={(e) => handleFormChange('title', e.target.value)}
                                placeholder="Contoh: Backend Developer"
                                required
                            />
                        </div>

                        {/* Nama Perusahaan */}
                        <div className="grid gap-2">
                            <Label style={{ fontSize: '13px', fontWeight: 600, color: '#1a1f2e' }}>
                                Nama Perusahaan
                            </Label>
                            <Input
                                value={form.company_name}
                                onChange={(e) => handleFormChange('company_name', e.target.value)}
                                placeholder="Contoh: PT Teknologi Indonesia"
                                required
                            />
                        </div>

                        {/* Lokasi */}
                        <div className="grid gap-2">
                            <Label style={{ fontSize: '13px', fontWeight: 600, color: '#1a1f2e' }}>
                                Lokasi
                            </Label>
                            <Input
                                value={form.location}
                                onChange={(e) => handleFormChange('location', e.target.value)}
                                placeholder="Contoh: Jakarta, DKI Jakarta"
                            />
                        </div>

                        {/* Type & Mode */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label style={{ fontSize: '13px', fontWeight: 600, color: '#1a1f2e' }}>
                                    Jenis Pekerjaan
                                </Label>
                                <select
                                    value={form.type}
                                    onChange={(e) => handleFormChange('type', e.target.value)}
                                    className="rounded-md border px-3 py-2 text-sm outline-none focus:ring-2"
                                    style={{ borderColor: '#e5eaee', background: '#ffffff', color: '#1a1f2e' }}
                                >
                                    {TYPES.map(([value, label]) => (
                                        <option key={value} value={value}>{label}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid gap-2">
                                <Label style={{ fontSize: '13px', fontWeight: 600, color: '#1a1f2e' }}>
                                    Mode Kerja
                                </Label>
                                <select
                                    value={form.mode}
                                    onChange={(e) => handleFormChange('mode', e.target.value)}
                                    className="rounded-md border px-3 py-2 text-sm outline-none focus:ring-2"
                                    style={{ borderColor: '#e5eaee', background: '#ffffff', color: '#1a1f2e' }}
                                >
                                    {MODES.map(([value, label]) => (
                                        <option key={value} value={value}>{label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Gaji & Batas Pendaftaran */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label style={{ fontSize: '13px', fontWeight: 600, color: '#1a1f2e' }}>
                                    Gaji (Rp)
                                </Label>
                                <Input
                                    type="number"
                                    value={form.salary}
                                    onChange={(e) => handleFormChange('salary', e.target.value)}
                                    placeholder="Contoh: 8000000"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label style={{ fontSize: '13px', fontWeight: 600, color: '#1a1f2e' }}>
                                    Batas Pendaftaran
                                </Label>
                                <Input
                                    type="date"
                                    value={form.deadline}
                                    onChange={(e) => handleFormChange('deadline', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Deskripsi */}
                        <div className="grid gap-2">
                            <Label style={{ fontSize: '13px', fontWeight: 600, color: '#1a1f2e' }}>
                                Deskripsi
                            </Label>
                            <textarea
                                value={form.description}
                                onChange={(e) => handleFormChange('description', e.target.value)}
                                placeholder="Jelaskan detail lowongan..."
                                rows={4}
                                required
                                className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2"
                                style={{ borderColor: '#e5eaee', background: '#ffffff', color: '#1a1f2e', resize: 'vertical' }}
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                                style={{ borderColor: '#e5eaee', color: '#374151' }}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                style={{ background: '#0d7a6e', color: '#ffffff' }}
                            >
                                Simpan Lowongan
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
