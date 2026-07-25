import { db } from '@/db';
import { sql } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await db.execute(sql`select 1`);
    return NextResponse.json({ ok: true, service: 'gasly-backend', database: 'connected', timestamp: new Date().toISOString() });
  } catch {
    return NextResponse.json({ ok: false, service: 'gasly-backend', database: 'unavailable' }, { status: 503 });
  }
}
