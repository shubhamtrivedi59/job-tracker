import 'server-only';

import { prisma } from '@/lib/prisma';
import type { ApplicationInput } from './schema';

export function getApplications(userId: string) {
    return prisma.application.findMany({
        where: {userId},
        orderBy: { createdAt: 'desc' },
    });
}

export function getApplicationById(userId:string, id: string) {
    return prisma.application.findUnique({
        where: { id, userId },
    });
}


export function insertApplication(userId:string, data:ApplicationInput) {
    return prisma.application.create({ data : {...data, userId} });
}

export async function updateApplicationById(userId:string, id:string, data:ApplicationInput) {
    const {count} = await prisma.application.updateMany({
        where: { id, userId },
        data,
    });
    return count > 0;
}

export async function deleteApplicationById(userId:string, id:string) {
    const {count} = await prisma.application.deleteMany({ where: { id, userId } });
    return count > 0;
}