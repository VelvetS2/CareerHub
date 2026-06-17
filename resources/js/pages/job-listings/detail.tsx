import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState, useRef } from 'react';
import { ArrowLeft, FileText, Pencil, Trash2, Upload, X } from 'lucide-react';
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

export default function JobListingDetail() {
    const { job, hasApplied, auth, flash } = usePage<{
        job: {
            id: number;
            title: string;
            company_name: string;
            company_logo: string | null;
            location: string | null;
            type: string;
            mode: string;
            description: string;
            salary: string | null;
            deadline: string | null;
            created_at: string;
            status: string;
            creator: { name: string };
        };
        hasApplied: boolean;
        auth: { user: { name: string; role: string } | null };
        flash: { success?: string; error?: string } | null;
    }>().props;

    // CV Upload dialog
    const [cvDialogOpen, setCvDialogOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [cvError, setCvError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Edit dialog
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editForm, setEditForm] = useState({
        title: job.title,
        company_name: job.company_name,
        location: job.location ?? '',
        type: job.type,
        mode: job.mode,
        salary: job.salary ?? '',
        deadline: job.deadline ? job.deadline.split('T')[0] : '',
        description: job.description,
    });
    const [editSubmitting, setEditSubmitting] = useState(false);

    // Delete dialog
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [deleteSubmitting, setDeleteSubmitting] = useState(false);

    const isLoggedIn = !!auth.user;
    const isAdmin = auth.user?.role === 'admin';

    // --- CV handlers ---
    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const selected = e.target.files?.[0];
        if (!selected) return;
        if (selected.type !== 'application/pdf') {
            setCvError('Hanya file PDF yang diizinkan.');
            return;
        }
        if (selected.size > 2 * 1024 * 1024) {
            setCvError('Ukuran file maksimal 2MB.');
            return;
        }
        setCvError(null);
        setFile(selected);
    }

    function handleDrop(e: React.DragEvent) {
        e.preventDefault();
        const dropped = e.dataTransfer.files[0];
        if (!dropped) return;
        if (dropped.type !== 'application/pdf') { setCvError('Hanya file PDF yang diizinkan.'); return; }
        if (dropped.size > 2 * 1024 * 1024) { setCvError('Ukuran file maksimal 2MB.'); return; }
        setCvError(null);
        setFile(dropped);
    }

    function handleDragOver(e: React.DragEvent) { e.preventDefault(); }

    function submitApplication(e: React.FormEvent) {
        e.preventDefault();
        if (!file) return;
        setSubmitting(true);
        const formData = new FormData();
        formData.append('cv', file);
        router.post(`/lowongan/${job.id}/apply`, formData, {
            onFinish: () => setSubmitting(false),
            onSuccess: () => {
                setCvDialogOpen(false);
                setFile(null);
                setCvError(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
            },
            onError: (errors) => {
                setCvError(errors.cv || Object.values(errors)[0] || 'Gagal mengirim lamaran.');
                setSubmitting(false);
            },
        });
    }

    function openCvDialog() {
        if (!isLoggedIn) { router.visit('/login'); return; }
        setCvDialogOpen(true);
    }

    // --- Edit handlers ---
    function handleEditChange(field: string, value: string) {
        setEditForm((prev) => ({ ...prev, [field]: value }));
    }

    function submitEdit(e: React.FormEvent) {
        e.preventDefault();
        setEditSubmitting(true);
        const payload = { ...editForm, salary: editForm.salary ? Number(editForm.salary) : '' };
        router.put(`/lowongan/${job.id}`, payload, {
            onFinish: () => setEditSubmitting(false),
            onSuccess: () => setEditDialogOpen(false),
        });
    }

    // --- Delete handlers ---
    function submitDelete() {
        setDeleteSubmitting(true);
        router.delete(`/lowongan/${job.id}`, {
            onFinish: () => setDeleteSubmitting(false),
        });
    }

    return (
        <>
            <Head title={`${job.title} — CareerHub`} />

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
                        {isLoggedIn && (
                            <>
                                {isAdmin && (
                                    <span
                                        className="rounded-full px-4 py-2 text-xs font-semibold"
                                        style={{ background: 'rgba(239,68,68,0.12)', color: '#991b1b' }}
                                    >
                                        Admin
                                    </span>
                                )}
                                <span
                                    className="rounded-full px-5 py-2.5 text-sm font-medium"
                                    style={{
                                        background: 'rgba(255,255,255,0.7)',
                                        backdropFilter: 'blur(12px)',
                                        color: '#20212B',
                                        border: '1px solid rgba(32,33,43,0.10)',
                                    }}
                                >
                                    {auth.user?.name}
                                </span>
                                <form onSubmit={(e) => { e.preventDefault(); router.post(logout()); }}>
                                    <button
                                        type="submit"
                                        className="rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:scale-105"
                                        style={{
                                            background: 'rgba(255,255,255,0.7)',
                                            backdropFilter: 'blur(12px)',
                                            color: '#991b1b',
                                            border: '1px solid rgba(32,33,43,0.10)',
                                        }}
                                    >
                                        Keluar
                                    </button>
                                </form>
                            </>
                        )}
                        {!isLoggedIn && (
                            <Link
                                href="/login"
                                className="rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:scale-105"
                                style={{ background: '#20212B', color: '#ffffff' }}
                            >
                                Masuk
                            </Link>
                        )}
                    </div>
                </nav>

                {/* Content */}
                <main className="flex flex-col items-center px-6 pb-24">
                    {/* Back Button */}
                    <div className="mb-6 w-full max-w-2xl">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 text-sm transition-all hover:scale-105"
                            style={{ color: 'rgba(87,87,97,1)' }}
                        >
                            <ArrowLeft size={14} />
                            Kembali ke daftar lowongan
                        </Link>
                    </div>

                    {/* Flash Messages */}
                    {flash?.success && (
                        <div
                            className="mb-4 w-full max-w-2xl rounded-2xl px-4 py-3 text-sm font-medium"
                            style={{
                                background: 'rgba(110,231,183,0.2)',
                                color: '#065f46',
                                border: '1px solid rgba(16,185,129,0.3)',
                            }}
                        >
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div
                            className="mb-4 w-full max-w-2xl rounded-2xl px-4 py-3 text-sm font-medium"
                            style={{
                                background: 'rgba(239,68,68,0.1)',
                                color: '#991b1b',
                                border: '1px solid rgba(239,68,68,0.2)',
                            }}
                        >
                            {flash.error}
                        </div>
                    )}

                    {/* Job Card */}
                    <div
                        className="w-full max-w-2xl rounded-2xl border p-6"
                        style={{
                            background: 'rgba(255,255,255,0.7)',
                            backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(32,33,43,0.10)',
                            borderTop: '3px solid #20212B',
                        }}
                    >
                        {/* Header: Logo + Judul */}
                        <div className="mb-5 flex items-start gap-4">
                            <div
                                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-base font-bold"
                                style={{ background: 'rgba(138,203,136,0.3)', color: '#20212B' }}
                            >
                                {job.company_logo ? (
                                    <img
                                        src={job.company_logo}
                                        alt={job.company_name}
                                        className="h-full w-full rounded-xl object-cover"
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
                                <h1 className="mb-1 text-xl font-semibold" style={{ color: '#20212B' }}>
                                    {job.title}
                                </h1>
                                <p className="text-sm font-medium" style={{ color: 'rgba(87,87,97,1)' }}>
                                    {job.company_name}
                                </p>
                            </div>
                        </div>

                        {/* Tags */}
                        <div className="mb-5 flex flex-wrap gap-2">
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

                        {/* Info Bar */}
                        <div
                            className="mb-6 grid grid-cols-2 gap-4 rounded-xl p-4 sm:grid-cols-3"
                            style={{
                                background: 'rgba(32,33,43,0.04)',
                                border: '1px solid rgba(32,33,43,0.08)',
                            }}
                        >
                            {job.salary && (
                                <div>
                                    <p className="mb-0.5 text-xs" style={{ color: 'rgba(87,87,97,1)' }}>Gaji</p>
                                    <p className="text-sm font-semibold" style={{ color: '#20212B' }}>
                                        Rp {Number(job.salary).toLocaleString('id-ID')}
                                    </p>
                                </div>
                            )}
                            {job.deadline && (
                                <div>
                                    <p className="mb-0.5 text-xs" style={{ color: 'rgba(87,87,97,1)' }}>Batas Pendaftaran</p>
                                    <p className="text-sm font-semibold" style={{ color: '#b45309' }}>
                                        {new Date(job.deadline).toLocaleDateString('id-ID', {
                                            day: 'numeric', month: 'long', year: 'numeric',
                                        })}
                                    </p>
                                </div>
                            )}
                            <div>
                                <p className="mb-0.5 text-xs" style={{ color: 'rgba(87,87,97,1)' }}>Diposting</p>
                                <p className="text-sm font-semibold" style={{ color: '#20212B' }}>
                                    {new Date(job.created_at).toLocaleDateString('id-ID', {
                                        day: 'numeric', month: 'long', year: 'numeric',
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Deskripsi */}
                        <div
                            className="mb-6"
                            style={{ borderTop: '1px solid rgba(32,33,43,0.08)', paddingTop: '20px' }}
                        >
                            <h2
                                className="mb-3 text-sm font-semibold"
                                style={{ fontFamily: "'Fraunces', serif", color: '#20212B' }}
                            >
                                Deskripsi Lowongan
                            </h2>
                            <p
                                className="text-sm leading-relaxed"
                                style={{ color: 'rgba(87,87,97,1)', whiteSpace: 'pre-line' }}
                            >
                                {job.description}
                            </p>
                        </div>

                        {/* Admin Actions */}
                        {isAdmin && (
                            <div
                                className="mb-5 flex items-center gap-3"
                                style={{ borderTop: '1px solid rgba(32,33,43,0.08)', paddingTop: '20px' }}
                            >
                                <button
                                    type="button"
                                    onClick={() => setEditDialogOpen(true)}
                                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-lg"
                                    style={{ background: '#20212B' }}
                                >
                                    <Pencil size={14} />
                                    Edit Lowongan
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setDeleteDialogOpen(true)}
                                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-lg"
                                    style={{ background: '#dc2626' }}
                                >
                                    <Trash2 size={14} />
                                    Hapus Lowongan
                                </button>
                            </div>
                        )}

                        {/* Apply CTA */}
                        {!isAdmin && (
                            <div
                                className="rounded-xl p-5 text-center"
                                style={{
                                    background: 'rgba(138,203,136,0.12)',
                                    border: '1px solid rgba(138,203,136,0.25)',
                                }}
                            >
                                <p className="mb-3 text-sm" style={{ color: 'rgba(87,87,97,1)' }}>
                                    {hasApplied
                                        ? 'Anda sudah melamar lowongan ini.'
                                        : 'Tertarik dengan lowongan ini?'}
                                </p>
                                {hasApplied ? (
                                    <span
                                        className="inline-block rounded-full px-6 py-2.5 text-sm font-semibold"
                                        style={{ background: 'rgba(87,87,97,0.2)', color: '#20212B' }}
                                    >
                                        Sudah Dilamar
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={openCvDialog}
                                        className="rounded-full px-7 py-2.5 text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-lg"
                                        style={{ background: '#20212B' }}
                                    >
                                        Lamar Sekarang
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Dialog Upload CV */}
            <Dialog open={cvDialogOpen} onOpenChange={setCvDialogOpen}>
                <DialogPortal>
                    <DialogOverlay />
                    <DialogContent
                        className="gap-0 overflow-hidden p-0"
                        style={{
                            maxWidth: '480px',
                            background: 'rgba(255,255,255,0.88)',
                            backdropFilter: 'blur(24px)',
                            borderRadius: '24px',
                            border: '1px solid rgba(32,33,43,0.10)',
                            boxShadow: '0 32px 80px rgba(32,33,43,0.18)',
                        }}
                    >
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
                                Lamar Lowongan
                            </DialogTitle>
                            <button
                                type="button"
                                onClick={() => { setCvDialogOpen(false); setFile(null); setCvError(null); }}
                                className="flex size-8 items-center justify-center rounded-full transition-all hover:scale-110"
                                style={{ background: 'rgba(32,33,43,0.06)', color: 'rgba(87,87,97,1)' }}
                            >
                                <X size={15} />
                            </button>
                        </div>

                        <form onSubmit={submitApplication} className="grid gap-4 px-7 pb-7">
                            <p className="text-sm" style={{ color: 'rgba(87,87,97,1)' }}>
                                Unggah CV/Portofolio Anda dalam format PDF (maksimal 2MB).
                            </p>

                            <div
                                className="cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all"
                                style={{
                                    borderColor: cvError ? '#ef4444' : file ? '#20212B' : 'rgba(32,33,43,0.15)',
                                    background: file ? 'rgba(138,203,136,0.08)' : 'rgba(32,33,43,0.03)',
                                }}
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".pdf,application/pdf"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                                {file ? (
                                    <div className="flex flex-col items-center gap-2">
                                        <FileText size={32} style={{ color: '#20212B' }} />
                                        <div>
                                            <p className="text-sm font-medium" style={{ color: '#20212B' }}>{file.name}</p>
                                            <p className="text-xs" style={{ color: 'rgba(87,87,97,1)' }}>{(file.size / 1024).toFixed(1)} KB</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={(e) => { e.stopPropagation(); setFile(null); if (fileInputRef.current) fileInputRef.current.value = ''; }}
                                            className="text-xs transition-opacity hover:opacity-70"
                                            style={{ color: '#ef4444' }}
                                        >
                                            Hapus file
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center gap-2">
                                        <Upload size={32} style={{ color: 'rgba(32,33,43,0.3)' }} />
                                        <div>
                                            <p className="text-sm font-medium" style={{ color: 'rgba(87,87,97,1)' }}>Tarik file ke sini atau klik untuk pilih</p>
                                            <p className="text-xs" style={{ color: 'rgba(32,33,43,0.35)' }}>Format: PDF | Maksimal: 2MB</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {cvError && (
                                <p className="text-xs" style={{ color: '#ef4444' }}>{cvError}</p>
                            )}

                            <div className="flex items-center justify-end gap-3 pt-2" style={{ borderTop: '1px solid rgba(32,33,43,0.08)' }}>
                                <button
                                    type="button"
                                    onClick={() => { setCvDialogOpen(false); setFile(null); setCvError(null); }}
                                    className="rounded-full px-6 py-2.5 text-sm font-medium transition-all hover:scale-105"
                                    style={{ background: 'rgba(32,33,43,0.06)', color: 'rgba(87,87,97,1)' }}
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={!file || submitting}
                                    className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-lg disabled:opacity-50"
                                    style={{ background: '#20212B' }}
                                >
                                    {submitting ? 'Mengirim...' : 'Kirim Lamaran'}
                                </button>
                            </div>
                        </form>
                    </DialogContent>
                </DialogPortal>
            </Dialog>

            {/* Dialog Edit Lowongan */}
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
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
                                Edit Lowongan
                            </DialogTitle>
                            <button
                                type="button"
                                onClick={() => setEditDialogOpen(false)}
                                className="flex size-8 items-center justify-center rounded-full transition-all hover:scale-110"
                                style={{ background: 'rgba(32,33,43,0.06)', color: 'rgba(87,87,97,1)' }}
                            >
                                <X size={15} />
                            </button>
                        </div>

                        <form onSubmit={submitEdit} className="grid gap-5 px-7 pb-7">
                            <div className="grid gap-2">
                                <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Judul Lowongan</Label>
                                <Input
                                    value={editForm.title}
                                    onChange={(e) => handleEditChange('title', e.target.value)}
                                    required
                                    className="rounded-xl"
                                    style={{ border: '1px solid rgba(32,33,43,0.12)', background: 'rgba(255,255,255,0.6)', color: '#20212B', boxShadow: '0 2px 8px rgba(32,33,43,0.04)' }}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Nama Perusahaan</Label>
                                <Input
                                    value={editForm.company_name}
                                    onChange={(e) => handleEditChange('company_name', e.target.value)}
                                    required
                                    className="rounded-xl"
                                    style={{ border: '1px solid rgba(32,33,43,0.12)', background: 'rgba(255,255,255,0.6)', color: '#20212B', boxShadow: '0 2px 8px rgba(32,33,43,0.04)' }}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Lokasi</Label>
                                <Input
                                    value={editForm.location}
                                    onChange={(e) => handleEditChange('location', e.target.value)}
                                    placeholder="Contoh: Jakarta, DKI Jakarta"
                                    className="rounded-xl"
                                    style={{ border: '1px solid rgba(32,33,43,0.12)', background: 'rgba(255,255,255,0.6)', color: '#20212B', boxShadow: '0 2px 8px rgba(32,33,43,0.04)' }}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Jenis Pekerjaan</Label>
                                    <select
                                        value={editForm.type}
                                        onChange={(e) => handleEditChange('type', e.target.value)}
                                        className="rounded-xl border px-3 py-2.5 text-sm outline-none"
                                        style={{ border: '1px solid rgba(32,33,43,0.12)', background: 'rgba(255,255,255,0.6)', color: '#20212B', boxShadow: '0 2px 8px rgba(32,33,43,0.04)' }}
                                    >
                                        {TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Mode Kerja</Label>
                                    <select
                                        value={editForm.mode}
                                        onChange={(e) => handleEditChange('mode', e.target.value)}
                                        className="rounded-xl border px-3 py-2.5 text-sm outline-none"
                                        style={{ border: '1px solid rgba(32,33,43,0.12)', background: 'rgba(255,255,255,0.6)', color: '#20212B', boxShadow: '0 2px 8px rgba(32,33,43,0.04)' }}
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
                                        value={editForm.salary}
                                        onChange={(e) => handleEditChange('salary', e.target.value)}
                                        placeholder="8000000"
                                        className="rounded-xl"
                                        style={{ border: '1px solid rgba(32,33,43,0.12)', background: 'rgba(255,255,255,0.6)', color: '#20212B', boxShadow: '0 2px 8px rgba(32,33,43,0.04)' }}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Batas Pendaftaran</Label>
                                    <Input
                                        type="date"
                                        value={editForm.deadline}
                                        onChange={(e) => handleEditChange('deadline', e.target.value)}
                                        className="rounded-xl"
                                        style={{ border: '1px solid rgba(32,33,43,0.12)', background: 'rgba(255,255,255,0.6)', color: '#20212B', boxShadow: '0 2px 8px rgba(32,33,43,0.04)' }}
                                    />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>Deskripsi</Label>
                                <textarea
                                    value={editForm.description}
                                    onChange={(e) => handleEditChange('description', e.target.value)}
                                    rows={4}
                                    required
                                    className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none"
                                    style={{ border: '1px solid rgba(32,33,43,0.12)', background: 'rgba(255,255,255,0.6)', color: '#20212B', boxShadow: '0 2px 8px rgba(32,33,43,0.04)', resize: 'vertical' }}
                                />
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-2" style={{ borderTop: '1px solid rgba(32,33,43,0.08)' }}>
                                <button
                                    type="button"
                                    onClick={() => setEditDialogOpen(false)}
                                    className="rounded-full px-6 py-2.5 text-sm font-medium transition-all hover:scale-105"
                                    style={{ background: 'rgba(32,33,43,0.06)', color: 'rgba(87,87,97,1)' }}
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={editSubmitting}
                                    className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-lg disabled:opacity-50"
                                    style={{ background: '#20212B' }}
                                >
                                    {editSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </button>
                            </div>
                        </form>
                    </DialogContent>
                </DialogPortal>
            </Dialog>

            {/* Dialog Hapus Lowongan */}
            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogPortal>
                    <DialogOverlay />
                    <DialogContent
                        className="gap-0 overflow-hidden p-0"
                        style={{
                            maxWidth: '400px',
                            background: 'rgba(255,255,255,0.92)',
                            backdropFilter: 'blur(24px)',
                            borderRadius: '24px',
                            border: '1px solid rgba(32,33,43,0.10)',
                            boxShadow: '0 32px 80px rgba(32,33,43,0.18)',
                        }}
                    >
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
                                Hapus Lowongan
                            </DialogTitle>
                            <button
                                type="button"
                                onClick={() => setDeleteDialogOpen(false)}
                                className="flex size-8 items-center justify-center rounded-full transition-all hover:scale-110"
                                style={{ background: 'rgba(32,33,43,0.06)', color: 'rgba(87,87,97,1)' }}
                            >
                                <X size={15} />
                            </button>
                        </div>

                        <div className="grid gap-4 px-7 pb-7">
                            <p className="text-sm" style={{ color: 'rgba(87,87,97,1)' }}>
                                Apakah Anda yakin ingin menghapus lowongan <strong style={{ color: '#20212B' }}>"{job.title}"</strong>? Tindakan ini tidak dapat dibatalkan.
                            </p>

                            <div className="flex items-center justify-end gap-3 pt-2" style={{ borderTop: '1px solid rgba(32,33,43,0.08)' }}>
                                <button
                                    type="button"
                                    onClick={() => setDeleteDialogOpen(false)}
                                    className="rounded-full px-6 py-2.5 text-sm font-medium transition-all hover:scale-105"
                                    style={{ background: 'rgba(32,33,43,0.06)', color: 'rgba(87,87,97,1)' }}
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    onClick={submitDelete}
                                    disabled={deleteSubmitting}
                                    className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-lg disabled:opacity-50"
                                    style={{ background: '#dc2626' }}
                                >
                                    {deleteSubmitting ? 'Menghapus...' : 'Ya, Hapus'}
                                </button>
                            </div>
                        </div>
                    </DialogContent>
                </DialogPortal>
            </Dialog>
        </>
    );
}
