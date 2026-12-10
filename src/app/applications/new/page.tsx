import Link from 'next/link';
import ApplicationForm from '@/features/applications/components/application-form';
import { createApplication } from '@/features/applications/actions';

// The static folder "new" wins over the dynamic "[id]" folder, so /applications/new
// renders this page instead of looking up an application with id "new".
const NewApplicationPage = () => {
    return (
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
            <Link href="/applications" className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white">
                ← All applications
            </Link>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight">New application</h1>
            <p className="mt-1 text-sm text-zinc-500">Track a job you&apos;ve saved or applied to.</p>

            <ApplicationForm action={createApplication} cancelHref="/applications" />
        </main>
    );
}

export default NewApplicationPage;
