import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';

export default function GuestLayout({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-svh flex-col" style={{ background: '#f8fafb' }}>
            <header
                className="sticky top-0 z-50 border-b bg-white px-6 py-4"
                style={{ borderColor: '#e5eaee' }}
            >
                <div className="mx-auto flex max-w-3xl items-center justify-between">
                    <Link href={home()} className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center">
                            <AppLogoIcon className="size-9 fill-current text-[#0d7a6e]" />
                        </div>
                        <span className="text-base font-semibold" style={{ color: '#1a1f2e' }}>
                            CareerHub
                        </span>
                    </Link>
                </div>
            </header>
            <main className="flex-1">{children}</main>
        </div>
    );
}
