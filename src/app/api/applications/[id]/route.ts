import { getApplicationById } from '@/lib/applications';

export async function GET(_request: Request, ctx: RouteContext<'/api/applications/[id]'>) {
    const { id } = await ctx.params;
    const application = await getApplicationById(id);
    if (!application) {
        return Response.json({ message: 'Application not found' }, { status: 404 });
    }
    return Response.json(application);
}