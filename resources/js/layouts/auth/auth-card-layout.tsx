import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Card, CardContent } from '@/components/ui/card';
import { home } from '@/routes';

export default function AuthCardLayout({
    children,
    title,
    description,
}: PropsWithChildren<{
    name?: string;
    title?: string;
    description?: string;
}>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10" style={{ background: '#f8fafb' }}>
            <div className="flex w-full max-w-md flex-col gap-6">
                <Link
                    href={home()}
                    className="flex items-center gap-2 self-center font-medium"
                >
                    <div className="flex h-9 w-9 items-center justify-center">
                        <AppLogoIcon className="size-9 fill-current text-[#0d7a6e]" />
                    </div>
                </Link>

                <div className="flex flex-col gap-6">
                    <div>
                        <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0d7a6e', marginBottom: '6px' }}>
                            CareerHub
                        </p>
                        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '22px', fontWeight: 400, lineHeight: 1.25, color: '#1a1f2e', marginBottom: '6px' }}>
                            {title}
                        </h1>
                        <p style={{ fontSize: '13px', color: '#6b7280' }}>{description}</p>
                    </div>
                    <Card className="rounded-xl">
                        <CardContent className="px-8 py-8">
                            {children}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
