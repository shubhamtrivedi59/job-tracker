import 'server-only';
import { prisma } from '@/lib/prisma';

export function upsertGithubUser(
    input:{
        githubId:string; 
        name?:string | null; 
        email?:string | null; 
        image?:string | null
    }
) {
    const { githubId, name, email, image } = input;
    return prisma.user.upsert({
        where: { githubId },
        update: { name, email, image },
        create: { githubId, name, email, image },
    });
}