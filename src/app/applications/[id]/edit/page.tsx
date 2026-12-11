import Link from 'next/link';
import { notFound } from 'next/navigation';
import ApplicationForm from '@/features/applications/components/application-form';
import { updateApplication } from '@/features/applications/actions';
import { getApplicationById } from '@/features/applications/data';
import { requireUserId } from '@/features/auth/session';

const EditApplicationPage = async (props: PageProps<'/applications/[id]/edit'>) => {
    const { id } = await props.params;
    const userId = await requireUserId()
    const application = await getApplicationById(userId, id);

    if (!application) {
        notFound();
    }

    return (
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
            <Link href={`/applications/${application.id}`} className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white">
                ← Back to {application.company}
            </Link>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight">Edit application</h1>
            <p className="mt-1 text-sm text-zinc-500">{application.company} · {application.role}</p>

            {/* .bind() pre-fills updateApplication's first argument (the id), so the
                form only supplies prevState and formData, like it does for create. */}
            <ApplicationForm
                action={updateApplication.bind(null, application.id)}
                application={application}
                cancelHref={`/applications/${application.id}`}
            />
        </main>
    );
}

export default EditApplicationPage;
