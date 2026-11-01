'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { applicationSchema } from '@/lib/application-schema';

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
        const application = await prisma.application.create({ data: result.data });
        id = application.id;
    } catch (error) {
        console.error(error);
        return { message: 'Could not save the application. Please try again.', values };
    }

    redirect(`/applications/${id}`);
}