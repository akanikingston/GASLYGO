import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  publicId: varchar('public_id', { length: 32 }).notNull().unique(),
  name: varchar('name', { length: 160 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 32 }).notNull(),
  role: varchar('role', { length: 24 }).notNull(), // customer | rider | station_admin | super_admin
  status: varchar('status', { length: 24 }).notNull().default('active'), // active | pending | suspended
  verified: boolean('verified').notNull().default(false),
  city: varchar('city', { length: 100 }).notNull(),
  device: varchar('device', { length: 160 }),
  lastSeenAt: timestamp('last_seen_at', { withTimezone: true }).defaultNow(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const gasStations = pgTable('gas_stations', {
  id: serial('id').primaryKey(),
  publicId: varchar('public_id', { length: 32 }).notNull().unique(),
  ownerUserId: integer('owner_user_id').references(() => users.id),
  name: varchar('name', { length: 180 }).notNull(),
  address: text('address').notNull(),
  city: varchar('city', { length: 100 }).notNull(),
  basePricePerKg: integer('base_price_per_kg').notNull().default(1800),
  inventoryKg: integer('inventory_kg').notNull().default(0),
  subscriptionStatus: varchar('subscription_status', { length: 24 }).notNull().default('active'),
  licenseVerified: boolean('license_verified').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const riderProfiles = pgTable('rider_profiles', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().unique().references(() => users.id),
  vehicleType: varchar('vehicle_type', { length: 120 }).notNull(),
  plateNumber: varchar('plate_number', { length: 32 }).notNull(),
  ratingTenth: integer('rating_tenth').notNull().default(48), // 48 = 4.8
  acceptanceRate: integer('acceptance_rate').notNull().default(92),
  totalEarningsNgn: integer('total_earnings_ngn').notNull().default(0),
  completedJobs: integer('completed_jobs').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  publicId: varchar('public_id', { length: 32 }).notNull().unique(),
  customerUserId: integer('customer_user_id').notNull().references(() => users.id),
  riderUserId: integer('rider_user_id').references(() => users.id),
  stationId: integer('station_id').notNull().references(() => gasStations.id),
  cylinderKg: integer('cylinder_kg').notNull(),
  cylinderQuantity: integer('cylinder_quantity').notNull().default(1),
  totalNgn: integer('total_ngn').notNull(),
  paymentMethod: varchar('payment_method', { length: 32 }).notNull(),
  paymentStatus: varchar('payment_status', { length: 24 }).notNull().default('escrow'),
  deliveryStatus: varchar('delivery_status', { length: 48 }).notNull().default('order_created'),
  deliveryAddress: text('delivery_address').notNull(),
  scheduledFor: timestamp('scheduled_for', { withTimezone: true }),
  proofOfDelivery: jsonb('proof_of_delivery'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const activityLogs = pgTable('activity_logs', {
  id: serial('id').primaryKey(),
  actorUserId: integer('actor_user_id').references(() => users.id),
  targetType: varchar('target_type', { length: 48 }).notNull(),
  targetPublicId: varchar('target_public_id', { length: 32 }).notNull(),
  action: varchar('action', { length: 120 }).notNull(),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const platformSettings = pgTable('platform_settings', {
  id: serial('id').primaryKey(),
  riderCommissionPercent: integer('rider_commission_percent').notNull().default(10),
  gaslyMarkupPerKg: integer('gasly_markup_per_kg').notNull().default(100),
  platformServiceFeeNgn: integer('platform_service_fee_ngn').notNull().default(300),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});
