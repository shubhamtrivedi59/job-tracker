import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { applicationSchema } from '@/features/applications/schema';
import { insertApplication, getApplications } from '@/features/applications/data';
import { getCurrentUserId } from '@/features/auth/session';

// GET /api/applications → 200 + JSON array
export async function GET() {
    const userId = await getCurrentUserId();
    if (!userId) return Response.json({ message: 'Unauthorized' }, { status: 401 });
    const applications = await getApplications(userId);
    return Response.json(applications);
}

// POST /api/applications → 201 + the created application
export async function POST(request: Request) {
    // 1. Parse: request.json() throws if the body isn't valid JSON.
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return Response.json({ message: 'Invalid JSON' }, { status: 400 });
    }

    // 2. Validate: safeParse never throws; it returns success or the errors.
    const result = applicationSchema.safeParse(body);
    if (!result.success) {
        return Response.json(
            { errors: z.flattenError(result.error).fieldErrors },
            { status: 400 },
        );
    }

    // 3. Save result.data (cleaned, only known fields), never the raw body.
    let application;
    try {
        const userId = await getCurrentUserId();
        if (!userId) return Response.json({ message: 'Unauthorized' }, { status: 401 });
        application = await insertApplication(userId, result.data);
    } catch (error) {
        console.error(error);
        return Response.json({ message: 'Could not save the application' }, { status: 500 });
    }

    // 4. Pages showing the list are now stale.
    revalidatePath('/applications');

    // 5. The HTTP status goes in the second argument, not in the body.
    return Response.json(application, { status: 201 });
}
