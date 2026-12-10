import { z } from 'zod';
import { Permit, Status } from '@/generated/prisma/enums';

// Empty form inputs arrive as ''. Store them as NULL, like the database expects.
const blankToNull = (value: unknown) =>
    value === undefined || (typeof value === 'string' && value.trim() === '') ? null : value;

const optional = <T extends z.ZodType>(schema: T) => z.preprocess(blankToNull, schema.nullable());

export const applicationSchema = z.object({
    company: z.string().trim().min(1, 'Company is required').max(200),
    role: z.string().trim().min(1, 'Role is required').max(200),
    status: z.enum(Status),
    permitSupport: z.enum(Permit),
    jobUrl: optional(z.url({ protocol: /^https?$/, message: 'Enter a valid http(s) URL' })),
    emailUsed: optional(z.email('Enter a valid email')),
    appliedAt: optional(z.coerce.date('Enter a valid date')),
    salaryRange: optional(z.string().trim().max(100)),
    recruiterName: optional(z.string().trim().max(200)),
    notes: optional(z.string().trim().max(5000)),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;