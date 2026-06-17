import { Head, Link } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { ArrowLeft, Download, Users } from 'lucide-react';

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

export default function AdminJobListingDetail() {
    const { job, applicants } = usePage<{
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
    }>().props;

    return (
        <>
            <Head title={`Admin: ${job.title} — CareerHub`} />

            <div className="min-h-screen" style={{ background: '#f8fafb' }}>
                {/* Navbar */}
                <header
                    className="sticky top-0 z-50 border-b bg-white px-6 py-4"
                    style={{ borderColor: '#e5eaee' }}
                >
                    <div className="mx-auto flex max-w-4xl items-center justify-between">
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
                            <span
                                className="rounded-md px-3 py-1.5 text-xs font-medium"
                                style={{ background: '#fee2e2', color: '#991b1b' }}
                            >
                                Admin
                            </span>
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-4xl px-6 py-8">
                    {/* Tombol Kembali */}
                    <Link
                        href="/dashboard"
                        className="mb-6 inline-flex items-center gap-1.5 text-sm transition-colors hover:underline"
                        style={{ color: '#0d7a6e' }}
                    >
                        <ArrowLeft size={14} />
                        Kembali ke dashboard
                    </Link>

                    {/* Card Lowongan */}
                    <div
                        className="mb-8 rounded-xl border p-6"
                        style={{
                            borderColor: '#e5eaee',
                            background: '#ffffff',
                            borderTop: '4px solid #0d7a6e',
                        }}
                    >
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
                                        .map((w: string) => w[0])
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

                        {/* Tags */}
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
                            className="grid grid-cols-2 gap-4 rounded-lg p-4 sm:grid-cols-3"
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
                    </div>

                    {/* Daftar Pelamar */}
                    <div>
                        <div className="mb-4 flex items-center justify-between">
                            <h2
                                className="text-lg font-bold"
                                style={{ fontFamily: "'DM Serif Display', serif", color: '#1a1f2e' }}
                            >
                                Daftar Pelamar
                            </h2>
                            <span
                                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                                style={{ background: '#e6f4f2', color: '#0d7a6e' }}
                            >
                                <Users size={12} />
                                {applicants.length} Pelamar
                            </span>
                        </div>

                        {applicants.length === 0 ? (
                            <div
                                className="rounded-xl border py-16 text-center"
                                style={{ borderColor: '#e5eaee', background: '#ffffff' }}
                            >
                                <p className="text-sm" style={{ color: '#6b7280' }}>
                                    Belum ada pelamar pada lowongan ini.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-hidden rounded-xl border" style={{ borderColor: '#e5eaee' }}>
                                {/* Table Header */}
                                <div
                                    className="grid grid-cols-12 gap-4 px-5 py-3 text-xs font-semibold"
                                    style={{ background: '#f8fafb', color: '#6b7280', borderBottom: '1px solid #e5eaee' }}
                                >
                                    <div className="col-span-1">#</div>
                                    <div className="col-span-4">Nama</div>
                                    <div className="col-span-4">Email</div>
                                    <div className="col-span-3">Tanggal Lamar</div>
                                </div>

                                {/* Table Rows */}
                                {applicants.map((applicant, index) => (
                                    <div
                                        key={applicant.id}
                                        className="grid grid-cols-12 items-center gap-4 border-b px-5 py-4 last:border-b-0"
                                        style={{ borderColor: '#e5eaee', background: '#ffffff' }}
                                    >
                                        <div className="col-span-1 text-sm font-semibold" style={{ color: '#6b7280' }}>
                                            {index + 1}
                                        </div>
                                        <div className="col-span-4">
                                            <p className="truncate text-sm font-medium" style={{ color: '#1a1f2e' }}>
                                                {applicant.user.name}
                                            </p>
                                        </div>
                                        <div className="col-span-4 truncate text-sm" style={{ color: '#6b7280' }}>
                                            {applicant.user.email}
                                        </div>
                                        <div className="col-span-2 text-sm" style={{ color: '#6b7280' }}>
                                            {new Date(applicant.created_at).toLocaleDateString('id-ID', {
                                                day: 'numeric', month: 'short', year: 'numeric',
                                            })}
                                        </div>
                                        <div className="col-span-1 flex items-center justify-end">
                                            <a
                                                href={`/admin/lowongan/${job.id}/download/${applicant.id}`}
                                                download
                                                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
                                                style={{ background: '#0d7a6e' }}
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
        </>
    );
}
