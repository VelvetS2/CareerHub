import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { ArrowLeft, Download, Pencil, Trash2, Users, X } from 'lucide-react';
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

export default function AdminJobListingDetail() {
    const { auth, job, applicants, flash } = usePage<{
        auth: { user: { name: string; role: string } | null };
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
        applicants: Array<{
            id: number;
            user: { id: number; name: string; email: string };
            cv_path: string;
            created_at: string;
        }>;
        flash: { success?: string; error?: string } | null;
    }>().props;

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

    // --- Edit handlers ---
    function handleEditChange(field: string, value: string) {
        setEditForm((prev) => ({ ...prev, [field]: value }));
    }

    function submitEdit(e: React.FormEvent) {
        e.preventDefault();
        setEditSubmitting(true);
        const payload = { ...editForm, salary: editForm.salary ? Number(editForm.salary) : '' };
        router.put(`/admin/lowongan/${job.id}`, payload, {
            onFinish: () => setEditSubmitting(false),
            onSuccess: () => setEditDialogOpen(false),
        });
    }

    // --- Delete handlers ---
    function submitDelete() {
        setDeleteSubmitting(true);
        router.delete(`/admin/lowongan/${job.id}`, {
            onFinish: () => setDeleteSubmitting(false),
        });
    }

    return (
        <>
            <Head title={`Admin: ${job.title} — CareerHub`} />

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
                        <span
                            className="rounded-full px-5 py-2.5 text-xs font-semibold"
                            style={{ background: 'rgba(239,68,68,0.12)', color: '#991b1b' }}
                        >
                            Admin
                        </span>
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
                    </div>
                </nav>

                {/* Content */}
                <main className="flex flex-col items-center px-6 pb-24">
                    {/* Back Button */}
                    <div className="mb-6 w-full max-w-3xl">
                        <Link
                            href="/dashboard"
                            className="inline-flex items-center gap-1.5 text-sm transition-all hover:scale-105"
                            style={{ color: 'rgba(87,87,97,1)' }}
                        >
                            <ArrowLeft size={14} />
                            Kembali ke dashboard
                        </Link>
                    </div>

                    {/* Flash Messages */}
                    {flash?.success && (
                        <div
                            className="mb-4 w-full max-w-3xl rounded-2xl px-4 py-3 text-sm font-medium"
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
                            className="mb-4 w-full max-w-3xl rounded-2xl px-4 py-3 text-sm font-medium"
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
                        className="mb-8 w-full max-w-3xl rounded-2xl border p-6"
                        style={{
                            background: 'rgba(255,255,255,0.7)',
                            backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(32,33,43,0.10)',
                            borderTop: '3px solid #20212B',
                        }}
                    >
                        {/* Header */}
                        <div className="mb-5 flex items-start justify-between gap-4">
                            <div className="flex items-start gap-4">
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
                                            .map((w: string) => w[0])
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

                            {/* Admin Action Buttons */}
                            <div className="flex items-center gap-2 shrink-0">
                                <button
                                    type="button"
                                    onClick={() => setEditDialogOpen(true)}
                                    className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-lg"
                                    style={{ background: '#20212B' }}
                                >
                                    <Pencil size={14} />
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setDeleteDialogOpen(true)}
                                    className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-lg"
                                    style={{ background: '#dc2626' }}
                                >
                                    <Trash2 size={14} />
                                    Hapus
                                </button>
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
                            className="grid grid-cols-2 gap-4 rounded-xl p-4 sm:grid-cols-3"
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
                    </div>

                    {/* Applicants Section */}
                    <div className="w-full max-w-3xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h2
                                className="text-lg font-medium"
                                style={{ fontFamily: "'Fraunces', serif", color: '#20212B' }}
                            >
                                Daftar Pelamar
                            </h2>
                            <span
                                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold"
                                style={{ background: 'rgba(138,203,136,0.2)', color: '#20212B' }}
                            >
                                <Users size={12} />
                                {applicants.length} Pelamar
                            </span>
                        </div>

                        {applicants.length === 0 ? (
                            <div
                                className="w-full rounded-2xl border py-16 text-center"
                                style={{
                                    background: 'rgba(255,255,255,0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(32,33,43,0.10)',
                                }}
                            >
                                <p className="text-sm" style={{ color: 'rgba(87,87,97,1)' }}>
                                    Belum ada pelamar pada lowongan ini.
                                </p>
                            </div>
                        ) : (
                            <div
                                className="overflow-hidden rounded-2xl border"
                                style={{
                                    background: 'rgba(255,255,255,0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(32,33,43,0.10)',
                                }}
                            >
                                <div
                                    className="grid grid-cols-12 gap-4 px-5 py-3 text-xs font-semibold"
                                    style={{
                                        background: 'rgba(32,33,43,0.04)',
                                        borderBottom: '1px solid rgba(32,33,43,0.08)',
                                        color: 'rgba(87,87,97,1)',
                                    }}
                                >
                                    <div className="col-span-1">#</div>
                                    <div className="col-span-4">Nama</div>
                                    <div className="col-span-4">Email</div>
                                    <div className="col-span-3">Tanggal Lamar</div>
                                </div>

                                {applicants.map((applicant, index) => (
                                    <div
                                        key={applicant.id}
                                        className="grid grid-cols-12 items-center gap-4 border-b px-5 py-4 last:border-b-0"
                                        style={{ borderColor: 'rgba(32,33,43,0.06)' }}
                                    >
                                        <div className="col-span-1 text-sm font-semibold" style={{ color: 'rgba(87,87,97,1)' }}>
                                            {index + 1}
                                        </div>
                                        <div className="col-span-4">
                                            <p className="truncate text-sm font-medium" style={{ color: '#20212B' }}>
                                                {applicant.user.name}
                                            </p>
                                        </div>
                                        <div className="col-span-4 truncate text-sm" style={{ color: 'rgba(87,87,97,1)' }}>
                                            {applicant.user.email}
                                        </div>
                                        <div className="col-span-2 text-sm" style={{ color: 'rgba(87,87,97,1)' }}>
                                            {new Date(applicant.created_at).toLocaleDateString('id-ID', {
                                                day: 'numeric', month: 'short', year: 'numeric',
                                            })}
                                        </div>
                                        <div className="col-span-1 flex items-center justify-end">
                                            <a
                                                href={`/admin/lowongan/${job.id}/download/${applicant.id}`}
                                                download
                                                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-white transition-all hover:scale-105 hover:shadow-lg"
                                                style={{ background: '#20212B' }}
                                            >
                                                <Download size={12} />
                                                CV
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </main>
            </div>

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
