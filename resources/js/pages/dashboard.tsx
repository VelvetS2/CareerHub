import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import AuthAurora from '@/components/auth-aurora';
import {
    Dialog,
    DialogContent,
    DialogPortal,
    DialogOverlay,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { logout } from '@/routes';
import { Plus, Search, X } from 'lucide-react';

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
        }>;
        filters: { keyword: string | null; type: string | null; mode: string | null };
    }>().props;

    const [keyword, setKeyword] = useState(filters.keyword ?? '');
    const [dialogOpen, setDialogOpen] = useState(false);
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

    const isAdmin = auth.user?.role === 'admin';
    const hasFilters = keyword || filters.type || filters.mode;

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
        const next = filters[key] === value ? null : value;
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
                setForm({ title: '', company_name: '', location: '', type: 'penuh_waktu', mode: 'ditempat', salary: '', deadline: '', description: '' });
                router.reload({ only: ['jobListings'] });
            },
        });
    }

    return (
        <>
            <Head title="Dashboard — CareerHub" />

            {/* Aurora Background */}
            <AuthAurora />

            <div className="relative z-10 min-h-screen" style={{ background: 'transparent' }}>
                {/* Nav */}
                <nav className="flex items-center justify-between px-12 py-7 max-md:px-6">
                    <div
                        className="text-xl font-medium"
                        style={{ fontFamily: "'Fraunces', serif", color: '#20212B' }}
                    >
                        CareerHub
                    </div>

                    <div className="flex items-center gap-3">
                        {isAdmin && (
                            <span
                                className="rounded-full px-5 py-2.5 text-xs font-semibold"
                                style={{ background: 'rgba(239,68,68,0.12)', color: '#991b1b' }}
                            >
                                Admin
                            </span>
                        )}
                        <span
                            className="rounded-full px-5 py-2.5 text-sm font-medium"
                            style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(12px)', color: '#20212B', border: '1px solid rgba(32,33,43,0.10)' }}
                        >
                            {auth.user?.name}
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
                    </div>
                </nav>

                {/* Main Content */}
                <main className="flex flex-col items-center px-6 pb-24">
                    {/* Header Row */}
                    <div className="mb-10 w-full max-w-2xl text-center">
                        <p
                            className="mb-4 text-xs uppercase tracking-[0.18em]"
                            style={{ color: 'rgba(87,87,97,1)' }}
                        >
                            {isAdmin ? 'Kelola Lowongan' : 'Dashboard Saya'}
                        </p>
                        <h1
                            className="mb-5 text-4xl font-medium leading-[1.08]"
                            style={{ fontFamily: "'Fraunces', serif", color: '#20212B', letterSpacing: '-0.01em' }}
                        >
                            {isAdmin ? 'Dashboard Admin' : 'Lowongan Tersimpan'}
                        </h1>
                        <p className="mb-8 text-sm leading-[1.6]" style={{ color: 'rgba(87,87,97,1)' }}>
                            {isAdmin
                                ? 'Kelola dan publikasikan lowongan kerja serta magang terbaru.'
                                : 'Lacak semua lowongan yang Anda lamar.'}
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
                                margin: '0 auto',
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

                    {/* Filter Row */}
                    <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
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
                        {isAdmin && (
                            <button
                                type="button"
                                onClick={() => setDialogOpen(true)}
                                className="rounded-full px-5 py-2 text-xs font-medium text-white transition-all hover:scale-105"
                                style={{ background: '#20212B' }}
                            >
                                + Tambah Lowongan
                            </button>
                        )}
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

                    {/* Cards */}
                    {jobListings.length === 0 ? (
                        <div
                            className="w-full max-w-2xl rounded-2xl border py-20 text-center"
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
                                    href={isAdmin ? `/admin/lowongan/${job.id}` : `/lowongan/${job.id}`}
                                    className="block rounded-2xl border p-5 transition-all hover:scale-[1.02] hover:shadow-lg"
                                    style={{
                                        background: 'rgba(255,255,255,0.7)',
                                        backdropFilter: 'blur(12px)',
                                        borderTop: '3px solid #20212B',
                                        borderColor: 'rgba(32,33,43,0.10)',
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
                                            <span className="rounded-full px-3 py-1 text-xs font-medium" style={{ background: 'rgba(138,203,136,0.2)', color: '#20212B' }}>
                                                {job.location}
                                            </span>
                                        )}
                                        <span className="rounded-full px-3 py-1 text-xs font-medium" style={{ background: 'rgba(255,191,70,0.2)', color: '#20212B' }}>
                                            {MODE_LABELS[job.mode] ?? job.mode}
                                        </span>
                                        <span className="rounded-full px-3 py-1 text-xs font-medium" style={{ background: 'rgba(87,87,97,0.1)', color: '#20212B' }}>
                                            {TYPE_LABELS[job.type] ?? job.type}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className="mb-4 line-clamp-2 text-xs leading-relaxed" style={{ color: 'rgba(87,87,97,1)' }}>
                                        {job.description}
                                    </p>

                                    {/* Footer */}
                                    <div
                                        className="flex items-center justify-between text-xs"
                                        style={{ borderTop: '1px solid rgba(32,33,43,0.08)', paddingTop: '12px', color: 'rgba(87,87,97,1)' }}
                                    >
                                        <span>{new Date(job.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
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

            {/* Dialog Tambah Lowongan (Admin) */}
            {isAdmin && (
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogPortal>
                        <DialogOverlay />
                        <DialogContent
                            className="gap-0 overflow-hidden p-0"
                            style={{
                                maxWidth: '560px',
                                background: 'rgba(255,255,255,0.88)',
                                backdropFilter: 'blur(24px)',
                                borderRadius: '24px',
                                border: '1px solid rgba(32,33,43,0.10)',
                                boxShadow: '0 32px 80px rgba(32,33,43,0.18)',
                            }}
                        >
                            {/* Header */}
                            <div
                                className="flex items-center justify-between px-7 pt-7 pb-5"
                                style={{ borderBottom: '1px solid rgba(32,33,43,0.08)' }}
                            >
                                <DialogTitle
                                    style={{
                                        fontFamily: "'Fraunces', serif",
                                        color: '#20212B',
                                        fontSize: '22px',
                                        fontWeight: 500,
                                    }}
                                >
                                    Tambah Lowongan Baru
                                </DialogTitle>
                                <button
                                    onClick={() => setDialogOpen(false)}
                                    className="flex size-8 items-center justify-center rounded-full transition-all hover:scale-110"
                                    style={{
                                        background: 'rgba(32,33,43,0.06)',
                                        color: 'rgba(87,87,97,1)',
                                    }}
                                >
                                    <X size={15} />
                                </button>
                            </div>

                            {/* Form Body */}
                            <form onSubmit={submitForm} className="grid gap-5 px-7 pb-7">
                                <div className="grid gap-2">
                                    <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Judul Lowongan</Label>
                                    <Input
                                        value={form.title}
                                        onChange={(e) => handleFormChange('title', e.target.value)}
                                        placeholder="Contoh: Backend Developer"
                                        required
                                        className="rounded-xl"
                                        style={{
                                            border: '1px solid rgba(32,33,43,0.12)',
                                            background: 'rgba(255,255,255,0.6)',
                                            backdropFilter: 'blur(8px)',
                                            color: '#20212B',
                                            boxShadow: '0 2px 8px rgba(32,33,43,0.04)',
                                        }}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Nama Perusahaan</Label>
                                    <Input
                                        value={form.company_name}
                                        onChange={(e) => handleFormChange('company_name', e.target.value)}
                                        placeholder="Contoh: PT Teknologi Indonesia"
                                        required
                                        className="rounded-xl"
                                        style={{
                                            border: '1px solid rgba(32,33,43,0.12)',
                                            background: 'rgba(255,255,255,0.6)',
                                            backdropFilter: 'blur(8px)',
                                            color: '#20212B',
                                            boxShadow: '0 2px 8px rgba(32,33,43,0.04)',
                                        }}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Lokasi</Label>
                                    <Input
                                        value={form.location}
                                        onChange={(e) => handleFormChange('location', e.target.value)}
                                        placeholder="Contoh: Jakarta, DKI Jakarta"
                                        className="rounded-xl"
                                        style={{
                                            border: '1px solid rgba(32,33,43,0.12)',
                                            background: 'rgba(255,255,255,0.6)',
                                            backdropFilter: 'blur(8px)',
                                            color: '#20212B',
                                            boxShadow: '0 2px 8px rgba(32,33,43,0.04)',
                                        }}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Jenis Pekerjaan</Label>
                                        <select
                                            value={form.type}
                                            onChange={(e) => handleFormChange('type', e.target.value)}
                                            className="rounded-xl border px-3 py-2.5 text-sm outline-none transition-all"
                                            style={{
                                                border: '1px solid rgba(32,33,43,0.12)',
                                                background: 'rgba(255,255,255,0.6)',
                                                backdropFilter: 'blur(8px)',
                                                color: '#20212B',
                                                boxShadow: '0 2px 8px rgba(32,33,43,0.04)',
                                            }}
                                        >
                                            {TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                                        </select>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Mode Kerja</Label>
                                        <select
                                            value={form.mode}
                                            onChange={(e) => handleFormChange('mode', e.target.value)}
                                            className="rounded-xl border px-3 py-2.5 text-sm outline-none transition-all"
                                            style={{
                                                border: '1px solid rgba(32,33,43,0.12)',
                                                background: 'rgba(255,255,255,0.6)',
                                                backdropFilter: 'blur(8px)',
                                                color: '#20212B',
                                                boxShadow: '0 2px 8px rgba(32,33,43,0.04)',
                                            }}
                                        >
                                            {MODES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Gaji (Rp)</Label>
                                        <Input
                                            type="number"
                                            value={form.salary}
                                            onChange={(e) => handleFormChange('salary', e.target.value)}
                                            placeholder="8000000"
                                            className="rounded-xl"
                                            style={{
                                                border: '1px solid rgba(32,33,43,0.12)',
                                                background: 'rgba(255,255,255,0.6)',
                                                backdropFilter: 'blur(8px)',
                                                color: '#20212B',
                                                boxShadow: '0 2px 8px rgba(32,33,43,0.04)',
                                            }}
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Batas Pendaftaran</Label>
                                        <Input
                                            type="date"
                                            value={form.deadline}
                                            onChange={(e) => handleFormChange('deadline', e.target.value)}
                                            className="rounded-xl"
                                            style={{
                                                border: '1px solid rgba(32,33,43,0.12)',
                                                background: 'rgba(255,255,255,0.6)',
                                                backdropFilter: 'blur(8px)',
                                                color: '#20212B',
                                                boxShadow: '0 2px 8px rgba(32,33,43,0.04)',
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-2">
                                    <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Deskripsi</Label>
                                    <textarea
                                        value={form.description}
                                        onChange={(e) => handleFormChange('description', e.target.value)}
                                        placeholder="Jelaskan detail lowongan..."
                                        rows={4}
                                        required
                                        className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none transition-all"
                                        style={{
                                            border: '1px solid rgba(32,33,43,0.12)',
                                            background: 'rgba(255,255,255,0.6)',
                                            backdropFilter: 'blur(8px)',
                                            color: '#20212B',
                                            boxShadow: '0 2px 8px rgba(32,33,43,0.04)',
                                            resize: 'vertical',
                                        }}
                                    />
                                </div>

                                {/* Footer Buttons */}
                                <div
                                    className="flex items-center justify-end gap-3 pt-2"
                                    style={{ borderTop: '1px solid rgba(32,33,43,0.08)' }}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setDialogOpen(false)}
                                        className="rounded-full px-6 py-2.5 text-sm font-medium transition-all hover:scale-105"
                                        style={{
                                            background: 'rgba(32,33,43,0.06)',
                                            color: 'rgba(87,87,97,1)',
                                        }}
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-lg"
                                        style={{ background: '#20212B' }}
                                    >
                                        Simpan Lowongan
                                    </button>
                                </div>
                            </form>
                        </DialogContent>
                    </DialogPortal>
                </Dialog>
            )}
        </>
    );
}
