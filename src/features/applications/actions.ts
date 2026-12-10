'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import {insertApplication, updateApplicationById, deleteApplicationById} from '@/features/applications/data';
import { applicationSchema } from '@/features/applications/schema';
import { revalidatePath } from 'next/cache';

export type ApplicationFormState = {
    errors?: Partial<Record<keyof z.infer<typeof applicationSchema>, string[]>>;
    values?: Record<string, string>;
    message?: string;
};

export async function createApplication(
    _prevState: ApplicationFormState,
    formData: FormData,
): Promise<ApplicationFormState> {
    const values = Object.fromEntries(formData) as Record<string, string>;
    const result = applicationSchema.safeParse(values);

    if (!result.success) {
        return { errors: z.flattenError(result.error).fieldErrors, values };
    }

    let id: string;
    try {
        const application = await insertApplication(result.data);
        id = application.id;
    } catch (error) {
        console.error(error);
        return { message: 'Could not save the application. Please try again.', values };
    }

    revalidatePath('/applications');
    redirect(`/applications/${id}`);
}

// `id` is filled in by .bind() on the edit page, never read from the form,
// so a user can't change which row gets updated by editing hidden fields.
export async function updateApplication(
    id: string,
    _prevState: ApplicationFormState,
    formData: FormData,
): Promise<ApplicationFormState> {
    const values = Object.fromEntries(formData) as Record<string, string>;
    const result = applicationSchema.safeParse(values);

    if (!result.success) {
        return { errors: z.flattenError(result.error).fieldErrors, values };
    }

    try {
        await updateApplicationById(id, result.data);
    } catch (error) {
        console.error(error);
        return { message: 'Could not save the application. Please try again.', values };
    }

    revalidatePath('/applications');
    revalidatePath(`/applications/${id}`);
    redirect(`/applications/${id}`);
}

/**
 * 
 * @param id The ID of the application to delete.
 */
export async function deleteApplication(id:string): Promise<void> {
    try {
        await deleteApplicationById(id);
    } catch (error) {
        console.error(error);
        throw new Error('Could not delete the application. Please try again.');
    }
    revalidatePath('/applications');
    redirect('/applications');
}