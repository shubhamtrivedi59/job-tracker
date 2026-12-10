import { getApplications } from '@/features/applications/data';

export async function GET() {
    const applications = await getApplications();
    const header = 'company,role,status,appliedAt,jobUrl,salaryRange,recruiterName,emailUsed,permitSupport,notes,createdAt';
    const rows = applications.map((a) =>
        [a.company, a.role, a.status, a.appliedAt?.toISOString().slice(0, 10),a.jobUrl, a.salaryRange, a.recruiterName, a.emailUsed, a.permitSupport, a.notes, a.createdAt.toISOString().slice(0, 10)]
            .map(cell)
            .join(',')
    );
    const csv = [header, ...rows].join('\n');

    return new Response(csv, {
        headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': 'attachment; filename="applications.csv"',
        },
    });
}

const cell = (v: unknown) => `"${String(v??'').replaceAll('"', '""')}"`;