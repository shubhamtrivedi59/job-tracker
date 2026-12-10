import 'server-only';

import { prisma } from '@/lib/prisma';
import type { ApplicationInput } from './schema';

export function getApplications() {
    return prisma.application.findMany({
        orderBy: { createdAt: 'desc' },
    });
}

export function getApplicationById(id: string) {
    return prisma.application.findUnique({
        where: { id },
    });
}


export function insertApplication(data:ApplicationInput) {
    return prisma.application.create({ data });
}

export function updateApplicationById(id:string, data:ApplicationInput) {
    return prisma.application.update({
        where: { id },
        data,
    });
}

export async function deleteApplicationById(id:string) {
    const {count} = await prisma.application.deleteMany({ where: { id } });
    return count > 0;
}