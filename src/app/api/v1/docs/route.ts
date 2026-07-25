import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  const origin = new URL(request.url).origin;

  return NextResponse.json({
    name: 'GASLY Backend API',
    version: 'v1',
    baseUrl: `${origin}/api/v1`,
    authentication: {
      header: 'x-gasly-admin-key: <GASLY_ADMIN_API_KEY>',
      alternative: 'Authorization: Bearer <GASLY_ADMIN_API_KEY>',
      note: 'Admin key is required in production for protected endpoints.',
    },
    setup: {
      endpoint: 'POST /api/v1/setup',
      note: 'Seeds the starter GASLY PostgreSQL data once after the schema is pushed.',
    },
    endpoints: [
      { method: 'GET', path: '/health', access: 'public', description: 'Database connectivity status' },
      { method: 'GET', path: '/docs', access: 'public', description: 'This API reference' },
      { method: 'GET', path: '/overview', access: 'admin', description: 'Platform totals and monitoring counts' },
      { method: 'GET', path: '/users?role=customer&status=active&q=adeola', access: 'admin', description: 'Search and monitor all end users' },
      { method: 'PATCH', path: '/users/:id', access: 'admin', description: 'Suspend, reactivate, or update verification state' },
      { method: 'GET', path: '/orders?status=refilling', access: 'admin', description: 'List LPG refill orders with related users and stations' },
    ],
  });
}
