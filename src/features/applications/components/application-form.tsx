'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import type { Application } from '@/generated/prisma/client';
import type { ApplicationFormState } from '@/features/applications/actions';
import { Permit, Status } from '@/generated/prisma/enums';
import { enumLabel } from '@/lib/format';

type ApplicationFormProps = {
    action: (state: ApplicationFormState, formData: FormData) => Promise<ApplicationFormState>;
    application?: Application;   // only passed when editing
    cancelHref: string;
};

const initialState: ApplicationFormState = {};

const FieldError = ({ messages }: { messages?: string[] }) =>
    messages ? <p className="mt-1 text-sm text-red-600 dark:text-red-400">{messages[0]}</p> : null;

const inputClass =
    'mt-1 block w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-zinc-400 dark:focus:ring-white/10';
const labelClass = 'block text-sm font-medium';

const ApplicationForm = ({action, application, cancelHref}: ApplicationFormProps) => {
    const [state, formAction, pending] = useActionState(action, initialState);

    return (
        <form action={formAction} noValidate className="mt-6 space-y-8 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <section className="grid gap-5 sm:grid-cols-2">
                    <h2 className="text-sm font-semibold text-zinc-500 sm:col-span-2">The job</h2>
                    <div>
                        <label htmlFor="company" className={labelClass}>Company *</label>
                        <input id="company" name="company" defaultValue={state.values?.company ?? application?.company} className={inputClass} placeholder="Spotify" />
                        <FieldError messages={state.errors?.company} />
                    </div>
                    <div>
                        <label htmlFor="role" className={labelClass}>Role *</label>
                        <input id="role" name="role" defaultValue={state.values?.role ?? application?.role} className={inputClass} placeholder="Frontend Engineer" />
                        <FieldError messages={state.errors?.role} />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="jobUrl" className={labelClass}>Job URL</label>
                        <input id="jobUrl" name="jobUrl" type="url" defaultValue={state.values?.jobUrl ?? application?.jobUrl ?? undefined} className={inputClass} placeholder="https://…" />
                        <FieldError messages={state.errors?.jobUrl} />
                    </div>
                    <div>
                        <label htmlFor="salaryRange" className={labelClass}>Salary range</label>
                        <input id="salaryRange" name="salaryRange" defaultValue={state.values?.salaryRange ?? application?.salaryRange ?? undefined} className={inputClass} placeholder="60–70k SEK/month" />
                        <FieldError messages={state.errors?.salaryRange} />
                    </div>
                    <div>
                        <label htmlFor="permitSupport" className={labelClass}>Work permit support</label>
                        <select id="permitSupport" name="permitSupport" key={state.values?.permitSupport} defaultValue={state.values?.permitSupport ?? application?.permitSupport ?? Permit.UNKNOWN} className={inputClass}>
                            {Object.values(Permit).map((permit) => (
                                <option key={permit} value={permit}>{enumLabel(permit)}</option>
                            ))}
                        </select>
                        <FieldError messages={state.errors?.permitSupport} />
                    </div>
                </section>

                <section className="grid gap-5 border-t border-zinc-200 pt-6 sm:grid-cols-2 dark:border-zinc-800">
                    <h2 className="text-sm font-semibold text-zinc-500 sm:col-span-2">Progress</h2>
                    <div>
                        <label htmlFor="status" className={labelClass}>Status</label>
                        <select id="status" name="status" key={state.values?.status} defaultValue={state.values?.status ?? application?.status ?? Status.SAVED} className={inputClass}>
                            {Object.values(Status).map((status) => (
                                <option key={status} value={status}>{enumLabel(status)}</option>
                            ))}
                        </select>
                        <FieldError messages={state.errors?.status} />
                    </div>
                    <div>
                        <label htmlFor="appliedAt" className={labelClass}>Applied on</label>
                        <input id="appliedAt" name="appliedAt" type="date" defaultValue={state.values?.appliedAt ?? application?.appliedAt?.toISOString().slice(0, 10)} className={inputClass} />
                        <FieldError messages={state.errors?.appliedAt} />
                    </div>
                    <div>
                        <label htmlFor="recruiterName" className={labelClass}>Recruiter</label>
                        <input id="recruiterName" name="recruiterName" defaultValue={state.values?.recruiterName ?? application?.recruiterName ?? undefined} className={inputClass} placeholder="Jane Smith" />
                        <FieldError messages={state.errors?.recruiterName} />
                    </div>
                    <div>
                        <label htmlFor="emailUsed" className={labelClass}>Email used</label>
                        <input id="emailUsed" name="emailUsed" type="email" defaultValue={state.values?.emailUsed ?? application?.emailUsed ?? undefined} className={inputClass} placeholder="you@example.com" />
                        <FieldError messages={state.errors?.emailUsed} />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="notes" className={labelClass}>Notes</label>
                        <textarea id="notes" name="notes" rows={4} defaultValue={state.values?.notes ?? application?.notes ?? undefined} className={inputClass} placeholder="Referral, interview prep, follow-up dates…" />
                        <FieldError messages={state.errors?.notes} />
                    </div>
                </section>

                {state.message && <p className="text-sm text-red-600 dark:text-red-400">{state.message}</p>}


                <div className="flex justify-end gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                    <Link
                        href={cancelHref}
                        className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
                    >
                        Cancel
                    </Link>

                    <button type="submit" disabled={pending} className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:opacity-50">
                     {pending ? 'Saving…' : 'Save application'}
                    </button>

                </div>
            </form>
    );
}

export default ApplicationForm;