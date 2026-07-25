import { db } from '@/db';
import { gasStations, orders, users } from '@/db/schema';
import { requireAdminApiKey } from '@/lib/admin-api';
import { eq, sql } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const denied = requireAdminApiKey(request);
  if (denied) return denied;

  const [customerResult, riderResult, stationResult, activeResult, pendingResult, orderResult, revenueResult] = await Promise.all([
    db.select({ value: sql<number>`count(*)::int` }).from(users).where(eq(users.role, 'customer')),
    db.select({ value: sql<number>`count(*)::int` }).from(users).where(eq(users.role, 'rider')),
    db.select({ value: sql<number>`count(*)::int` }).from(gasStations),
    db.select({ value: sql<number>`count(*)::int` }).from(users).where(eq(users.status, 'active')),
    db.select({ value: sql<number>`count(*)::int` }).from(users).where(eq(users.status, 'pending')),
    db.select({ value: sql<number>`count(*)::int` }).from(orders),
    db.select({ value: sql<number>`coalesce(sum(${orders.totalNgn}), 0)::int` }).from(orders),
  ]);

  return NextResponse.json({
    users: {
      customers: customerResult[0]?.value ?? 0,
      riders: riderResult[0]?.value ?? 0,
      stationAdmins: stationResult[0]?.value ?? 0,
      active: activeResult[0]?.value ?? 0,
      pending: pendingResult[0]?.value ?? 0,
    },
    orders: { total: orderResult[0]?.value ?? 0 },
    revenue: { totalNgn: revenueResult[0]?.value ?? 0 },
    updatedAt: new Date().toISOString(),
  });
}
