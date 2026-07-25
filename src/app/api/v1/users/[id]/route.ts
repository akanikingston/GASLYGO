import { db } from '@/db';
import { activityLogs, users } from '@/db/schema';
import { requireAdminApiKey } from '@/lib/admin-api';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const validStatuses = new Set(['active', 'pending', 'suspended']);

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = requireAdminApiKey(request);
  if (denied) return denied;

  const { id } = await params;
  const body = await request.json().catch(() => ({})) as { status?: string; verified?: boolean };

  if (body.status && !validStatuses.has(body.status)) {
    return NextResponse.json({ error: 'Invalid status. Use active, pending, or suspended.' }, { status: 400 });
  }
  if (body.status === undefined && body.verified === undefined) {
    return NextResponse.json({ error: 'Provide status and/or verified.' }, { status: 400 });
  }

  const [updated] = await db
    .update(users)
    .set({
      ...(body.status ? { status: body.status } : {}),
      ...(typeof body.verified === 'boolean' ? { verified: body.verified } : {}),
      lastSeenAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(users.publicId, id))
    .returning();

  if (!updated) return NextResponse.json({ error: 'User not found.' }, { status: 404 });

  await db.insert(activityLogs).values({
    targetType: 'user',
    targetPublicId: updated.publicId,
    action: body.status ? `account_${body.status}` : 'verification_updated',
    metadata: { status: body.status, verified: body.verified, source: 'admin_api' },
  });

  return NextResponse.json({ data: updated, message: `User ${updated.publicId} updated successfully.` });
}
