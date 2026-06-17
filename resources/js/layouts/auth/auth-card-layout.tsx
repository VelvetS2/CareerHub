import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import AuthAurora from '@/components/auth-aurora';
import { home } from '@/routes';

export default function AuthCardLayout({
    children,
    eyebrow,
    title,
    description,
}: PropsWithChildren<{
    eyebrow?: string;
    title?: string;
    description?: string;
}>) {
    return (
        <div
            className="relative min-h-svh"
            style={{ background: '#ffffff', zIndex: 1 }}
        >
            {/* Aurora Background */}
            <AuthAurora />

            {/* Page Content */}
            <div className="relative z-10 flex min-h-svh flex-col">
                {/* Nav */}
                <nav className="flex items-center justify-between px-12 py-7 max-md:px-6">
                    <div
                        className="text-xl font-medium"
                        style={{ fontFamily: "'Fraunces', serif", color: '#20212B' }}
                    >
                        CareerHub
                    </div>
                    <Link
                        href={home()}
                        className="rounded-full px-5 py-2.5 text-sm font-medium transition-colors hover:opacity-80"
                        style={{
                            border: '1px solid rgba(32,33,43,0.10)',
                            color: '#20212B',
                        }}
                    >
                        Lihat Lowongan
                    </Link>
                </nav>

                {/* Hero / Form Area */}
                <main className="flex flex-1 flex-col items-center justify-center px-6 pb-[120px]">
                    <div className="w-full max-w-md text-center">
                        {/* Eyebrow */}
                        {eyebrow && (
                            <p
                                className="mb-4 text-xs uppercase tracking-[0.18em]"
                                style={{ color: 'rgba(87,87,97,1)' }}
                            >
                                {eyebrow}
                            </p>
                        )}

                        {/* Headline */}
                        {title && (
                            <h1
                                className="mb-5 text-4xl font-medium leading-[1.08]"
                                style={{
                                    fontFamily: "'Fraunces', serif",
                                    color: '#20212B',
                                    letterSpacing: '-0.01em',
                                }}
                            >
                                {title}
                            </h1>
                        )}

                        {/* Subtitle */}
                        {description && (
                            <p
                                className="mb-8 text-base leading-[1.6]"
                                style={{ color: 'rgba(87,87,97,1)', maxWidth: '42ch', margin: '0 auto 32px' }}
                            >
                                {description}
                            </p>
                        )}

                        {/* Glass Card */}
                        <div
                            className="text-left"
                            style={{
                                background: 'rgba(255,255,255,0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(32,33,43,0.10)',
                                borderRadius: '24px',
                                padding: '32px',
                                boxShadow: '0 12px 32px rgba(32,33,43,0.06)',
                            }}
                        >
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
