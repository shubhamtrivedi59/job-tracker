import { deleteApplicationById, getApplicationById } from '@/features/applications/data';
import { getCurrentUserId } from '@/features/auth/session';
import { revalidatePath } from 'next/cache';

export async function GET(_request: Request, ctx: RouteContext<'/api/applications/[id]'>) {
    const userId = await getCurrentUserId();
    if (!userId) return Response.json({ message: 'Unauthorized' }, { status: 401 });
    const { id } = await ctx.params;
    const application = await getApplicationById(userId,id);
    if (!application) {
        return Response.json({ message: 'Application not found' }, { status: 404 });
    }
    return Response.json(application);
}

export async function DELETE(_request: Request, ctx: RouteContext<'/api/applications/[id]'>) {
    const userId = await getCurrentUserId();
    if (!userId) return Response.json({ message: 'Unauthorized' }, { status: 401 });
    const {id} = await ctx.params;
    const deleted = await deleteApplicationById(userId, id);
    if (!deleted) {
        return Response.json({ message: 'Application not found' }, { status: 404 });
    }
    revalidatePath('/applications')
    revalidatePath(`/applications/${id}`);
    return new Response(null, { status: 204 });
}