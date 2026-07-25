import { db } from '@/db';
import { gasStations, orders, users } from '@/db/schema';
import { requireAdminApiKey } from '@/lib/admin-api';
import { desc, eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const denied = requireAdminApiKey(request);
  if (denied) return denied;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const requestedLimit = Number(searchParams.get('limit') ?? 50);
  const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 100) : 50;

  const orderRows = await db
    .select()
    .from(orders)
    .where(status ? eq(orders.deliveryStatus, status) : undefined)
    .orderBy(desc(orders.createdAt))
    .limit(limit);

  const [userRows, stationRows] = await Promise.all([
    db.select().from(users),
    db.select().from(gasStations),
  ]);

  const userById = new Map(userRows.map((user) => [user.id, user]));
  const stationById = new Map(stationRows.map((station) => [station.id, station]));

  const data = orderRows.map((order) => ({
    ...order,
    customer: userById.get(order.customerUserId) ?? null,
    rider: order.riderUserId ? userById.get(order.riderUserId) ?? null : null,
    station: stationById.get(order.stationId) ?? null,
  }));

  return NextResponse.json({ data, count: data.length, filters: { status, limit } });
}
