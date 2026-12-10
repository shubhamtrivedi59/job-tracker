import { deleteApplicationById, getApplicationById } from '@/features/applications/data';
import { revalidatePath } from 'next/cache';

export async function GET(_request: Request, ctx: RouteContext<'/api/applications/[id]'>) {
    const { id } = await ctx.params;
    const application = await getApplicationById(id);
    if (!application) {
        return Response.json({ message: 'Application not found' }, { status: 404 });
    }
    return Response.json(application);
}

export async function DELETE(_request: Request, ctx: RouteContext<'/api/applications/[id]'>) {
    const {id} = await ctx.params;
    const deleted = await deleteApplicationById(id);
    if (!deleted) {
        return Response.json({ message: 'Application not found' }, { status: 404 });
    }
    revalidatePath('/applications')
    revalidatePath(`/applications/${id}`);
    return new Response(null, { status: 204 });
}