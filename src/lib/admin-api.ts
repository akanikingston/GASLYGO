import { NextResponse } from 'next/server';

/**
 * Protects admin-only API routes with GASLY_ADMIN_API_KEY.
 * Local development remains usable when no key is configured; production does not.
 */
export function requireAdminApiKey(request: Request) {
  const configuredKey = process.env.GASLY_ADMIN_API_KEY;

  if (!configuredKey) {
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        { error: 'Backend admin key is not configured. Set GASLY_ADMIN_API_KEY.' },
        { status: 503 },
      );
    }
    return null;
  }

  const bearer = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  const headerKey = request.headers.get('x-gasly-admin-key');
  const providedKey = bearer || headerKey;

  if (providedKey !== configuredKey) {
    return NextResponse.json(
      { error: 'Unauthorized. Supply x-gasly-admin-key or Authorization: Bearer <key>.' },
      { status: 401 },
    );
  }

  return null;
}
