import { db } from '@/db';
import { users } from '@/db/schema';
import { requireAdminApiKey } from '@/lib/admin-api';
import { and, desc, eq, ilike, or } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const validRoles = new Set(['customer', 'rider', 'station_admin', 'super_admin']);
const validStatuses = new Set(['active', 'pending', 'suspended']);

export async function GET(request: Request) {
  const denied = requireAdminApiKey(request);
  if (denied) return denied;

  const { searchParams } = new URL(request.url);
  const role = searchParams.get('role');
  const status = searchParams.get('status');
  const q = searchParams.get('q')?.trim();
  const requestedLimit = Number(searchParams.get('limit') ?? 50);
  const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 100) : 50;

  const filters = [];
  if (role && validRoles.has(role)) filters.push(eq(users.role, role));
  if (status && validStatuses.has(status)) filters.push(eq(users.status, status));
  if (q) {
    const pattern = `%${q}%`;
    filters.push(or(
      ilike(users.name, pattern),
      ilike(users.email, pattern),
      ilike(users.phone, pattern),
      ilike(users.publicId, pattern),
      ilike(users.city, pattern),
    ));
  }

  const result = await db
    .select({
      id: users.id,
      publicId: users.publicId,
      name: users.name,
      email: users.email,
      phone: users.phone,
      role: users.role,
      status: users.status,
      verified: users.verified,
      city: users.city,
      device: users.device,
      lastSeenAt: users.lastSeenAt,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .from(users)
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(desc(users.lastSeenAt))
    .limit(limit);

  return NextResponse.json({ data: result, count: result.length, filters: { role, status, q, limit } });
}
