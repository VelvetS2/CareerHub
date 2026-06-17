import { Link, router, usePage } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { logout } from '@/routes';

export default function DashboardHeader({
    userName,
}: {
    userName: string;
}) {
    function handleLogout(e: React.FormEvent) {
        e.preventDefault();
        router.post(logout());
    }

    return (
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
                        <AppLogoIcon className="size-5 fill-current text-white" />
                    </div>
                    <span className="text-base font-semibold" style={{ color: '#1a1f2e' }}>
                        CareerHub
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <span
                        className="rounded-md px-3 py-1.5 text-xs font-medium"
                        style={{ background: '#e6f4f2', color: '#0d7a6e' }}
                    >
                        Dashboard
                    </span>
                    <span
                        className="rounded-md px-4 py-1.5 text-sm font-medium"
                        style={{ background: '#f8fafb', color: '#374151', border: '1px solid #e5eaee' }}
                    >
                        {userName}
                    </span>
                    <form onSubmit={handleLogout}>
                        <button
                            type="submit"
                            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:opacity-80"
                            style={{ background: '#fee2e2', color: '#991b1b' }}
                        >
                            <LogOut size={14} />
                            Keluar
                        </button>
                    </form>
                </div>
            </div>
        </header>
    );
}
