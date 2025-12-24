// src/db/schema.ts

import {
  boolean,
  integer,
  json,
  numeric,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  unique,
  varchar,
} from "drizzle-orm/pg-core";

import { relations } from "drizzle-orm";

// =================================================================
//   1. AUTH TABLES (Better-Auth Adapter)
// =================================================================

export const user = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const session = pgTable("sessions", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => new Date())
    .notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable(
  "accounts",
  {
    id: text("id").notNull(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", {
      withTimezone: true,
    }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", {
      withTimezone: true,
    }),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => {
    return {
      providerUserPk: primaryKey({
        columns: [table.providerId, table.accountId],
      }),
    };
  }
);

export const verification = pgTable("verifications", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

// =================================================================
//   2. USER PROFILE & E-COMMERCE TABLES
// =================================================================

// 2a. User Profile (Extra Info)
export const userProfiles = pgTable("user_profiles", {
  id: text("id").primaryKey(),
  userId: text("user_id") // 🟢 Matches user.id (text)
    .notNull()
    .references(() => user.id, { onDelete: "cascade" })
    .unique(),
  phone: varchar("phone", { length: 20 }),
  addressLine1: text("address_line1"),
  addressLine2: text("address_line2"),
  city: varchar("city", { length: 100 }),
  state: varchar("state", { length: 100 }),
  country: varchar("country", { length: 100 }),
  postalCode: varchar("postal_code", { length: 20 }),
  dateOfBirth: timestamp("date_of_birth"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => new Date())
    .notNull(),
});

// 2b. Product Master
export const products = pgTable("products", {
  id: serial("id").primaryKey().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  brand: varchar("brand", { length: 100 }),
  basePrice: numeric("base_price", { precision: 10, scale: 2 }).notNull(),
  salePrice: numeric("sale_price", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 2c. Product Variants (Color, Size, Images)
export const productColors = pgTable("product_colors", {
  id: serial("id").primaryKey().notNull(),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  colorName: varchar("color_name", { length: 100 }).notNull(),
  colorHex: varchar("color_hex", { length: 7 }),
  mainImageUrl: text("main_image_url"),
});

export const productColorSizes = pgTable("product_color_sizes", {
  id: serial("id").primaryKey().notNull(),
  productColorId: integer("product_color_id")
    .notNull()
    .references(() => productColors.id, { onDelete: "cascade" }),
  size: varchar("size", { length: 50 }).notNull(),
  stock: integer("stock").default(0).notNull(),
  priceOverride: numeric("price_override", { precision: 10, scale: 2 }),
});

export const productColorImages = pgTable("product_color_images", {
  id: serial("id").primaryKey().notNull(),
  productColorId: integer("product_color_id")
    .notNull()
    .references(() => productColors.id, { onDelete: "cascade" }),
  imageUrl: text("image_url").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

// 2d. Coupons
export const coupons = pgTable("coupons", {
  id: serial("id").primaryKey().notNull(),
  code: varchar("code", { length: 50 }).notNull().unique(),
  description: text("description"),
  discountType: varchar("discount_type", { length: 20 }).notNull(),
  discountValue: numeric("discount_value", {
    precision: 10,
    scale: 2,
  }).notNull(),
  minOrderValue: numeric("min_order_value", { precision: 10, scale: 2 }),
  maxUses: integer("max_uses"),
  usedCount: integer("used_count").default(0).notNull(),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// =================================================================
//   3. ORDER & TRANSACTION TABLES
// =================================================================

// 3a. Orders Master
export const orders = pgTable("orders", {
  id: serial("id").primaryKey().notNull(),
  userId: text("user_id").references(() => user.id, {
    onDelete: "set null",
  }),
  status: varchar("status", { length: 50 }).notNull(),
  totalAmount: numeric("total_amount", { precision: 12, scale: 2 }).notNull(),
  couponId: integer("coupon_id").references(() => coupons.id, {
    onDelete: "set null",
  }),
  discountAmount: numeric("discount_amount", {
    precision: 10,
    scale: 2,
  }).default("0"),
  paymentMethod: varchar("payment_method", { length: 100 }),
  paymentStatus: varchar("payment_status", { length: 50 }),
  orderId: varchar("order_id", { length: 255 }),
  shippingAddress: json("shipping_address"),
  billingAddress: json("billing_address"),
  placedAt: timestamp("placed_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 3b. Order Items
export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey().notNull(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "set null" }),
  productColorId: integer("product_color_id").references(
    () => productColors.id,
    { onDelete: "set null" }
  ),
  productColorSizeId: integer("product_color_size_id").references(
    () => productColorSizes.id,
    { onDelete: "set null" }
  ),
  quantity: integer("quantity").notNull(),
  price: numeric("price", { precision: 12, scale: 2 }).notNull(),
  colorNameSnapshot: varchar("color_name_snapshot", { length: 100 }),
  sizeSnapshot: varchar("size_snapshot", { length: 50 }),
});

// 3c. Product Reviews
export const productReviews = pgTable("product_reviews", {
  id: serial("id").primaryKey().notNull(),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  userId: text("user_id").references(() => user.id, {
    onDelete: "set null",
  }),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 3d. Wishlist
export const wishlists = pgTable("wishlists", {
  id: serial("id").primaryKey().notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 3e. Cart Items
export const cartItems = pgTable(
  "cart_items",
  {
    id: serial("id").primaryKey().notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    productColorId: integer("product_color_id")
      .notNull()
      .references(() => productColors.id, { onDelete: "cascade" }),
    productColorSizeId: integer("product_color_size_id")
      .notNull()
      .references(() => productColorSizes.id, { onDelete: "cascade" }),
    quantity: integer("quantity").notNull().default(1),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => {
    return {
      cartUserProductUnique: unique("cart_user_product_unique").on(
        table.userId,
        table.productId,
        table.productColorId,
        table.productColorSizeId
      ),
    };
  }
);

// =================================================================
//   4. RELATIONS DEFINITIONS (for easy querying)
// =================================================================

// 4a. User Relations
export const usersRelations = relations(user, ({ many, one }) => ({
  sessions: many(session),
  accounts: many(account),
  profile: one(userProfiles),
  orders: many(orders),
  reviews: many(productReviews),
  wishlists: many(wishlists),
  cartItems: many(cartItems),
}));

export const sessionsRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const userProfilesRelations = relations(userProfiles, ({ one }) => ({
  user: one(user, {
    fields: [userProfiles.userId],
    references: [user.id],
  }),
}));

// 4b. Product Relations
export const productsRelations = relations(products, ({ many }) => ({
  colors: many(productColors),
  orderItems: many(orderItems),
  reviews: many(productReviews),
  wishlists: many(wishlists),
  cartItems: many(cartItems),
}));

export const productColorsRelations = relations(
  productColors,
  ({ one, many }) => ({
    product: one(products, {
      fields: [productColors.productId],
      references: [products.id],
    }),
    sizes: many(productColorSizes),
    images: many(productColorImages),
    orderItems: many(orderItems),
    cartItems: many(cartItems),
  })
);

export const productColorSizesRelations = relations(
  productColorSizes,
  ({ one, many }) => ({
    color: one(productColors, {
      fields: [productColorSizes.productColorId],
      references: [productColors.id],
    }),
    orderItems: many(orderItems),
    cartItems: many(cartItems),
  })
);

// 4c. Order and Coupon Relations
export const couponsRelations = relations(coupons, ({ many }) => ({
  orders: many(orders),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(user, {
    fields: [orders.userId],
    references: [user.id],
  }),
  coupon: one(coupons, {
    fields: [orders.couponId],
    references: [coupons.id],
  }),
  items: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
  product: one(products, {
    fields: [orderItems.productId],
    references: [products.id],
  }),
  color: one(productColors, {
    fields: [orderItems.productColorId],
    references: [productColors.id],
  }),
  size: one(productColorSizes, {
    fields: [orderItems.productColorSizeId],
    references: [productColorSizes.id],
  }),
}));

// 4d. Cart and Wishlist Relations
export const cartItemsRelations = relations(cartItems, ({ one }) => ({
  user: one(user, {
    fields: [cartItems.userId],
    references: [user.id],
  }),
  product: one(products, {
    fields: [cartItems.productId],
    references: [products.id],
  }),
  color: one(productColors, {
    fields: [cartItems.productColorId],
    references: [productColors.id],
  }),
  size: one(productColorSizes, {
    fields: [cartItems.productColorSizeId],
    references: [productColorSizes.id],
  }),
}));

export const wishlistsRelations = relations(wishlists, ({ one }) => ({
  user: one(user, {
    fields: [wishlists.userId],
    references: [user.id],
  }),
  product: one(products, {
    fields: [wishlists.productId],
    references: [products.id],
  }),
}));

export const productReviewsRelations = relations(productReviews, ({ one }) => ({
  user: one(user, {
    fields: [productReviews.userId],
    references: [user.id],
  }),
  product: one(products, {
    fields: [productReviews.productId],
    references: [products.id],
  }),
}));
