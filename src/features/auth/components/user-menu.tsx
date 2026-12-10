import { auth, signIn, signOut } from '@/auth';
import Button from '@/components/ui/button';
import { connection } from 'next/server';

const UserMenu = async () => {
    await connection();
    const session = await auth();   // reads + decrypts the session cookie (null if logged out)

    if (!session?.user) {
        return (
            <form
                action={async () => {
                    'use server';
                    await signIn('github', { redirectTo: '/applications' });
                }}
            >
                <Button type="submit">Sign in with GitHub</Button>
            </form>
        );
    }

    return (
        <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-500">{session.user.name ?? session.user.email}</span>
            <form
                action={async () => {
                    'use server';
                    await signOut({ redirectTo: '/' });
                }}
            >
                <Button type="submit" variant="secondary">Sign out</Button>
            </form>
        </div>
    );
};

export default UserMenu;