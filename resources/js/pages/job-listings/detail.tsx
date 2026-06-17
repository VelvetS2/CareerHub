import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState, useRef } from 'react';
import { ArrowLeft, FileText, Upload } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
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

    const [dialogOpen, setDialogOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const isLoggedIn = !!auth.user;
    const isAdmin = auth.user?.role === 'admin';
    const canApply = isLoggedIn && !isAdmin && !hasApplied;

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const selected = e.target.files?.[0];
        if (!selected) return;

        if (selected.type !== 'application/pdf') {
            setError('Hanya file PDF yang diizinkan.');
            return;
        }

        if (selected.size > 2 * 1024 * 1024) {
            setError('Ukuran file maksimal 2MB.');
            return;
        }

        setError(null);
        setFile(selected);
        setPreview(URL.createObjectURL(selected));
    }

    function handleDrop(e: React.DragEvent) {
        e.preventDefault();
        const dropped = e.dataTransfer.files[0];
        if (!dropped) return;

        if (dropped.type !== 'application/pdf') {
            setError('Hanya file PDF yang diizinkan.');
            return;
        }
        if (dropped.size > 2 * 1024 * 1024) {
            setError('Ukuran file maksimal 2MB.');
            return;
        }

        setError(null);
        setFile(dropped);
        setPreview(URL.createObjectURL(dropped));
    }

    function handleDragOver(e: React.DragEvent) {
        e.preventDefault();
    }

    function submitApplication(e: React.FormEvent) {
        e.preventDefault();
        if (!file) return;

        setSubmitting(true);
        const formData = new FormData();
        formData.append('cv', file);

        router.post(`/lowongan/${job.id}/apply`, formData, {
            onFinish: () => setSubmitting(false),
            onSuccess: () => {
                setDialogOpen(false);
                setFile(null);
                setPreview(null);
                setError(null);
            },
            onError: (errors) => {
                setError(errors.cv || Object.values(errors)[0] || 'Gagal mengirim lamaran.');
                setSubmitting(false);
            },
        });
    }

    function openDialog() {
        if (!isLoggedIn) {
            router.visit('/login');
            return;
        }
        setDialogOpen(true);
    }

    return (
        <>
            <Head title={`${job.title} — CareerHub`} />

            <div className="min-h-screen" style={{ background: '#f8fafb' }}>
                {/* Navbar */}
                <header
                    className="sticky top-0 z-50 border-b bg-white px-6 py-4"
                    style={{ borderColor: '#e5eaee' }}
                >
                    <div className="mx-auto flex max-w-3xl items-center justify-between">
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
                    </div>
                </header>

                <main className="mx-auto max-w-3xl px-6 py-8">
                    {/* Flash Messages */}
                    {flash?.success && (
                        <div
                            className="mb-4 rounded-lg px-4 py-3 text-sm font-medium"
                            style={{ background: '#d1fae5', color: '#065f46', border: '1px solid #6ee7b7' }}
                        >
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div
                            className="mb-4 rounded-lg px-4 py-3 text-sm font-medium"
                            style={{ background: '#fee2e2', color: '#991b1b', border: '1px solid #fca5a5' }}
                        >
                            {flash.error}
                        </div>
                    )}

                    {/* Tombol Kembali */}
                    <Link
                        href="/"
                        className="mb-6 inline-flex items-center gap-1.5 text-sm transition-colors hover:underline"
                        style={{ color: '#0d7a6e' }}
                    >
                        <ArrowLeft size={14} />
                        Kembali ke daftar lowongan
                    </Link>

                    {/* Card Lowongan */}
                    <div
                        className="rounded-xl border p-6"
                        style={{
                            borderColor: '#e5eaee',
                            background: '#ffffff',
                            borderTop: '4px solid #0d7a6e',
                        }}
                    >
                        {/* Header: Logo + Judul */}
                        <div className="mb-5 flex items-start gap-4">
                            <div
                                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-base font-bold"
                                style={{ background: '#e6f4f2', color: '#0d7a6e' }}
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
                                <h1 className="mb-1 text-xl font-bold" style={{ color: '#1a1f2e' }}>
                                    {job.title}
                                </h1>
                                <p className="text-sm font-medium" style={{ color: '#0d7a6e' }}>
                                    {job.company_name}
                                </p>
                            </div>
                        </div>

                        {/* Tags: Lokasi, Mode, Tipe */}
                        <div className="mb-5 flex flex-wrap gap-2">
                            {job.location && (
                                <span
                                    className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium"
                                    style={{ border: '1px solid #0d7a6e', color: '#0d7a6e', background: '#e6f4f2' }}
                                >
                                    <svg viewBox="0 0 24 24" className="size-3 fill-current">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                    </svg>
                                    {job.location}
                                </span>
                            )}
                            <span
                                className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium"
                                style={{ border: '1px solid #0d7a6e', color: '#0d7a6e', background: '#e6f4f2' }}
                            >
                                {MODE_LABELS[job.mode] ?? job.mode}
                            </span>
                            <span
                                className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium"
                                style={{ border: '1px solid #0d7a6e', color: '#0d7a6e', background: '#e6f4f2' }}
                            >
                                {TYPE_LABELS[job.type] ?? job.type}
                            </span>
                        </div>

                        {/* Info Bar */}
                        <div
                            className="mb-6 grid grid-cols-2 gap-4 rounded-lg p-4 sm:grid-cols-3"
                            style={{ background: '#f8fafb', border: '1px solid #e5eaee' }}
                        >
                            {job.salary && (
                                <div>
                                    <p className="mb-0.5 text-xs" style={{ color: '#6b7280' }}>Gaji</p>
                                    <p className="text-sm font-semibold" style={{ color: '#1a1f2e' }}>
                                        Rp {Number(job.salary).toLocaleString('id-ID')}
                                    </p>
                                </div>
                            )}
                            {job.deadline && (
                                <div>
                                    <p className="mb-0.5 text-xs" style={{ color: '#6b7280' }}>Batas Pendaftaran</p>
                                    <p className="text-sm font-semibold" style={{ color: '#92400e' }}>
                                        {new Date(job.deadline).toLocaleDateString('id-ID', {
                                            day: 'numeric', month: 'long', year: 'numeric',
                                        })}
                                    </p>
                                </div>
                            )}
                            <div>
                                <p className="mb-0.5 text-xs" style={{ color: '#6b7280' }}>Diposting</p>
                                <p className="text-sm font-semibold" style={{ color: '#1a1f2e' }}>
                                    {new Date(job.created_at).toLocaleDateString('id-ID', {
                                        day: 'numeric', month: 'long', year: 'numeric',
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Deskripsi */}
                        <div className="mb-6">
                            <h2 className="mb-2 text-sm font-semibold" style={{ color: '#1a1f2e' }}>
                                Deskripsi Lowongan
                            </h2>
                            <p
                                className="text-sm leading-relaxed"
                                style={{ color: '#374151', whiteSpace: 'pre-line' }}
                            >
                                {job.description}
                            </p>
                        </div>

                        {/* Tombol Lamar */}
                        <div className="rounded-lg p-4 text-center" style={{ background: '#e6f4f2' }}>
                            <p className="mb-3 text-sm" style={{ color: '#374151' }}>
                                {hasApplied
                                    ? 'Anda sudah melamar lowongan ini.'
                                    : 'Tertarik dengan lowongan ini?'}
                            </p>
                            {hasApplied ? (
                                <span
                                    className="inline-block rounded-lg px-6 py-2.5 text-sm font-semibold"
                                    style={{ background: '#6b7280', color: '#ffffff' }}
                                >
                                    Sudah Dilamar
                                </span>
                            ) : (
                                <button
                                    type="button"
                                    onClick={openDialog}
                                    className="rounded-lg px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                                    style={{ background: '#0d7a6e' }}
                                >
                                    Lamar Sekarang
                                </button>
                            )}
                        </div>
                    </div>
                </main>
            </div>

            {/* Dialog Upload CV */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent style={{ maxWidth: '480px' }}>
                    <DialogHeader>
                        <DialogTitle style={{ fontFamily: "'DM Serif Display', serif", color: '#1a1f2e' }}>
                            Lamar Lowongan
                        </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={submitApplication} className="grid gap-4">
                        <p className="text-sm" style={{ color: '#6b7280' }}>
                            Unggah CV/Portofolio Anda dalam format PDF (maksimal 2MB).
                        </p>

                        {/* Drop Zone */}
                        <div
                            className="relative cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-colors"
                            style={{
                                borderColor: error ? '#ef4444' : file ? '#0d7a6e' : '#e5eaee',
                                background: file ? '#e6f4f2' : '#f8fafb',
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
                                    <FileText size={32} style={{ color: '#0d7a6e' }} />
                                    <div>
                                        <p className="text-sm font-medium" style={{ color: '#1a1f2e' }}>
                                            {file.name}
                                        </p>
                                        <p className="text-xs" style={{ color: '#6b7280' }}>
                                            {(file.size / 1024).toFixed(1)} KB
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setFile(null);
                                            setPreview(null);
                                            if (fileInputRef.current) fileInputRef.current.value = '';
                                        }}
                                        className="text-xs transition-colors hover:underline"
                                        style={{ color: '#ef4444' }}
                                    >
                                        Hapus file
                                    </button>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center gap-2">
                                    <Upload size={32} style={{ color: '#9ca3af' }} />
                                    <div>
                                        <p className="text-sm font-medium" style={{ color: '#374151' }}>
                                            Tarik file ke sini atau klik untuk pilih
                                        </p>
                                        <p className="text-xs" style={{ color: '#9ca3af' }}>
                                            Format: PDF | Maksimal: 2MB
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {error && (
                            <p className="text-xs" style={{ color: '#ef4444' }}>
                                {error}
                            </p>
                        )}

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                    setDialogOpen(false);
                                    setFile(null);
                                    setError(null);
                                }}
                                style={{ borderColor: '#e5eaee', color: '#374151' }}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={!file || submitting}
                                style={{ background: '#0d7a6e', color: '#ffffff', opacity: (!file || submitting) ? 0.5 : 1 }}
                            >
                                {submitting ? 'Mengirim...' : 'Kirim Lamaran'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
