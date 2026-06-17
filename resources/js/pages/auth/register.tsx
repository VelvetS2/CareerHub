import { Form, Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/register';
import { login } from '@/routes';

export default function Register() {
    return (
        <>
            <Head title="Daftar — CareerHub" />

            <Form
                {...store.form()}
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name" style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>
                                    Nama Lengkap
                                </Label>
                                <Input
                                    id="name"
                                    type="text"
                                    name="name"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    placeholder="Masukkan nama lengkap"
                                    style={{
                                        borderColor: errors.name ? '#ef4444' : 'rgba(32,33,43,0.10)',
                                        background: 'transparent',
                                        color: '#20212B',
                                    }}
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email" style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>
                                    Alamat Email
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    tabIndex={2}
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
                                <Label htmlFor="password" style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>
                                    Kata Sandi
                                </Label>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={3}
                                    autoComplete="new-password"
                                    placeholder="Minimal 8 karakter"
                                    style={{ borderColor: errors.password ? '#ef4444' : 'rgba(32,33,43,0.10)' }}
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password_confirmation" style={{ fontSize: '13px', fontWeight: 600, color: '#20212B' }}>
                                    Konfirmasi Kata Sandi
                                </Label>
                                <PasswordInput
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    required
                                    tabIndex={4}
                                    autoComplete="new-password"
                                    placeholder="Ulangi kata sandi"
                                    style={{ borderColor: errors.password_confirmation ? '#ef4444' : 'rgba(32,33,43,0.10)' }}
                                />
                                <InputError message={errors.password_confirmation} />
                            </div>

                            <Button
                                type="submit"
                                tabIndex={5}
                                disabled={processing}
                                data-test="register-button"
                                className="mt-1 w-full rounded-full text-sm font-medium transition-all hover:scale-[1.02] hover:shadow-lg"
                                style={{ background: '#20212B', color: '#ffffff' }}
                            >
                                {processing ? <Spinner /> : 'Daftar'}
                            </Button>
                        </div>
                    </>
                )}
            </Form>

            <p className="mt-5 text-center text-sm" style={{ color: 'rgba(87,87,97,1)' }}>
                Sudah punya akun?{' '}
                <Link
                    href={login()}
                    className="font-medium transition-opacity hover:opacity-70"
                    style={{ color: '#20212B' }}
                >
                    Masuk di sini
                </Link>
            </p>
        </>
    );
}

Register.layout = {
    eyebrow: 'CareerHub',
    title: 'Buat akun baru',
    description: 'Bergabung dengan CareerHub dan mulai temukan peluang karier Anda.',
};
