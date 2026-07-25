import { db } from '@/db';
import { activityLogs, gasStations, orders, platformSettings, riderProfiles, users } from '@/db/schema';
import { requireAdminApiKey } from '@/lib/admin-api';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const denied = requireAdminApiKey(request);
  if (denied) return denied;

  const existing = await db.select({ id: users.id }).from(users).limit(1);
  if (existing.length > 0) {
    return NextResponse.json({
      message: 'Backend is already initialized. Existing data was preserved.',
      initialized: true,
      seedRequired: false,
    });
  }

  const insertedUsers = await db.insert(users).values([
    { publicId: 'ADM-0001', name: 'Gasly Super Admin', email: 'admin@gasly.ng', phone: '+234 800 427 5900', role: 'super_admin', status: 'active', verified: true, city: 'Port Harcourt', device: 'Admin Console • Web' },
    { publicId: 'CUS-10428', name: 'Adeola Bello', email: 'adeola.bello@email.com', phone: '+234 803 000 0000', role: 'customer', status: 'active', verified: true, city: 'Port Harcourt', device: 'iPhone 15 • iOS' },
    { publicId: 'CUS-10791', name: 'Chikezie Okafor', email: 'chikezie.okafor@email.com', phone: '+234 806 210 9421', role: 'customer', status: 'active', verified: true, city: 'Lagos', device: 'Samsung S24 • Android' },
    { publicId: 'RID-2341', name: 'Musa Adamu', email: 'musa.rider@gasly.ng', phone: '+234 805 330 6812', role: 'rider', status: 'active', verified: true, city: 'Port Harcourt', device: 'Tecno Camon • Android' },
    { publicId: 'RID-2345', name: 'Mary James', email: 'mary.james@gasly.ng', phone: '+234 812 024 9410', role: 'rider', status: 'active', verified: true, city: 'Lagos', device: 'iPhone 14 • iOS' },
    { publicId: 'STA-0001', name: 'Greenfield Gas Manager', email: 'ops@greenfieldgas.ng', phone: '+234 803 811 5522', role: 'station_admin', status: 'active', verified: true, city: 'Port Harcourt', device: 'Station Dashboard • Web' },
  ]).returning({ id: users.id, publicId: users.publicId });

  const idByPublicId = new Map(insertedUsers.map((user) => [user.publicId, user.id]));
  const customerAdeola = idByPublicId.get('CUS-10428')!;
  const customerChikezie = idByPublicId.get('CUS-10791')!;
  const riderMusa = idByPublicId.get('RID-2341')!;
  const riderMary = idByPublicId.get('RID-2345')!;
  const greenfieldOwner = idByPublicId.get('STA-0001')!;

  const insertedStations = await db.insert(gasStations).values([
    { publicId: 'STN-001', ownerUserId: greenfieldOwner, name: 'Greenfield Gas', address: '12 Woji Road, Port Harcourt', city: 'Port Harcourt', basePricePerKg: 1800, inventoryKg: 3400, subscriptionStatus: 'active', licenseVerified: true },
    { publicId: 'STN-014', name: 'City Gas Station', address: '45 Aba Road, Port Harcourt', city: 'Port Harcourt', basePricePerKg: 1820, inventoryKg: 2100, subscriptionStatus: 'active', licenseVerified: true },
    { publicId: 'STN-021', name: 'Reliable Gas Hub', address: '8 GRA Phase 2, Port Harcourt', city: 'Obio-Akpor', basePricePerKg: 1830, inventoryKg: 800, subscriptionStatus: 'pending', licenseVerified: false },
  ]).returning({ id: gasStations.id, publicId: gasStations.publicId });

  const stationByPublicId = new Map(insertedStations.map((station) => [station.publicId, station.id]));
  const greenfield = stationByPublicId.get('STN-001')!;
  const cityGas = stationByPublicId.get('STN-014')!;

  await db.insert(riderProfiles).values([
    { userId: riderMusa, vehicleType: 'Cargo Tricycle', plateNumber: 'PH-2341', ratingTenth: 49, acceptanceRate: 92, totalEarningsNgn: 184200, completedJobs: 129 },
    { userId: riderMary, vehicleType: 'Motorcycle', plateNumber: 'LA-2345', ratingTenth: 48, acceptanceRate: 96, totalEarningsNgn: 133450, completedJobs: 96 },
  ]);

  await db.insert(orders).values([
    { publicId: 'GSLY-7821', customerUserId: customerAdeola, riderUserId: riderMusa, stationId: greenfield, cylinderKg: 12, cylinderQuantity: 1, totalNgn: 25250, paymentMethod: 'wallet', paymentStatus: 'escrow', deliveryStatus: 'refilling', deliveryAddress: '12 Woji Road, Port Harcourt' },
    { publicId: 'GSLY-7818', customerUserId: customerChikezie, riderUserId: riderMary, stationId: cityGas, cylinderKg: 6, cylinderQuantity: 2, totalNgn: 24440, paymentMethod: 'card', paymentStatus: 'settled', deliveryStatus: 'completed', deliveryAddress: '45 Aba Road, Port Harcourt', proofOfDelivery: { otpVerified: true, verifiedAt: new Date().toISOString() } },
  ]);

  await db.insert(platformSettings).values({ riderCommissionPercent: 10, gaslyMarkupPerKg: 100, platformServiceFeeNgn: 300 });
  await db.insert(activityLogs).values([
    { actorUserId: customerAdeola, targetType: 'order', targetPublicId: 'GSLY-7821', action: 'order_refilling', metadata: { station: 'STN-001', rider: 'RID-2341' } },
    { actorUserId: riderMusa, targetType: 'rider', targetPublicId: 'RID-2341', action: 'rider_online', metadata: { city: 'Port Harcourt' } },
    { actorUserId: greenfieldOwner, targetType: 'station', targetPublicId: 'STN-001', action: 'inventory_updated', metadata: { inventoryKg: 3400 } },
  ]);

  return NextResponse.json({
    message: 'GASLY backend seeded successfully.',
    initialized: true,
    users: insertedUsers.length,
    stations: insertedStations.length,
    orders: 2,
  }, { status: 201 });
}
