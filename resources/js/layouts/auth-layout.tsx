import AuthLayoutTemplate from '@/layouts/auth/auth-card-layout';

export default function AuthLayout({
    eyebrow,
    title,
    description,
    children,
}: {
    eyebrow?: string;
    title?: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <AuthLayoutTemplate eyebrow={eyebrow} title={title} description={description}>
            {children}
        </AuthLayoutTemplate>
    );
}
