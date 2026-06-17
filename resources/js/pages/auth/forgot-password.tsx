// Components
import { Form, Head } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { login } from '@/routes';
import { email } from '@/routes/password';

export default function ForgotPassword({ status }: { status?: string }) {
    return (
        <>
            <Head title="Lupa Kata Sandi" />

            {status && (
                <div className="mb-4 text-center text-sm font-medium" style={{ color: '#0d7a6e' }}>
                    {status}
                </div>
            )}

            <div className="space-y-5">
                <p style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.6 }}>
                    Lupa kata sandi? Masukkan alamat email Anda dan kami akan mengirimkan link untuk mereset kata sandi.
                </p>

                <Form {...email.form()}>
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="email" style={{ fontSize: '13px', fontWeight: 600, color: '#1a1f2e' }}>
                                    Alamat Email
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    autoComplete="off"
                                    autoFocus
                                    placeholder="email@email.com"
                                />

                                <InputError message={errors.email} />
                            </div>

                            <div className="mt-5">
                                <Button
                                    type="submit"
                                    className="w-full rounded-lg text-sm font-semibold"
                                    style={{ backgroundColor: '#0d7a6e' }}
                                    disabled={processing}
                                    data-test="email-password-reset-link-button"
                                >
                                    {processing && (
                                        <LoaderCircle className="h-4 w-4 animate-spin" />
                                    )}
                                    Kirim Link Reset
                                </Button>
                            </div>
                        </>
                    )}
                </Form>

                <div className="text-center text-sm" style={{ color: '#6b7280' }}>
                    <span>Ingat kata sandi Anda? </span>
                    <TextLink href={login()} style={{ color: '#0d7a6e' }}>Masuk di sini</TextLink>
                </div>
            </div>
        </>
    );
}

ForgotPassword.layout = {
    title: 'Lupa Kata Sandi',
    description: 'Masukkan email untuk menerima link reset kata sandi',
};
