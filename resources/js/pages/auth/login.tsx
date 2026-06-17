import { Form, Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import { register } from '@/routes';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Masuk — CareerHub" />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="email" style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>
                                    Alamat Email
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="nama@email.com"
                                    style={{
                                        borderColor: errors.email ? '#ef4444' : 'rgba(32,33,43,0.10)',
                                        background: 'transparent',
                                        color: '#20212B',
                                    }}
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password" style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>
                                        Kata Sandi
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-xs"
                                            tabIndex={5}
                                            style={{ color: '#575761' }}
                                        >
                                            Lupa kata sandi?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Masukkan kata sandi"
                                    style={{ borderColor: errors.password ? '#ef4444' : 'rgba(32,33,43,0.10)' }}
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center gap-2">
                                <Checkbox id="remember" name="remember" tabIndex={3} />
                                <Label htmlFor="remember" style={{ fontSize: '13px', color: 'rgba(87,87,97,1)' }}>
                                    Ingat saya
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                                className="mt-1 w-full rounded-full text-sm font-medium transition-all hover:scale-[1.02] hover:shadow-lg"
                                style={{ background: '#20212B', color: '#ffffff' }}
                            >
                                {processing ? <Spinner /> : 'Masuk'}
                            </Button>
                        </div>
                    </>
                )}
            </Form>

            {status && (
                <p className="mt-4 text-center text-sm font-medium" style={{ color: '#575761' }}>
                    {status}
                </p>
            )}

            <p className="mt-5 text-center text-sm" style={{ color: 'rgba(87,87,97,1)' }}>
                Belum punya akun?{' '}
                <Link
                    href={register()}
                    className="font-medium transition-opacity hover:opacity-70"
                    style={{ color: '#20212B' }}
                >
                    Daftar di sini
                </Link>
            </p>
        </>
    );
}

Login.layout = {
    eyebrow: 'CareerHub',
    title: 'Masuk ke akun Anda',
    description: 'Temukan lowongan kerja dan magang terbaik untuk masa depan Anda.',
};
