import { mutation, query } from "./_generated/server";

// Save or update user details
export const saveUserDetails = mutation(async ({ db }, details) => {
  const existing = await db.query("userDetails").first();
  if (existing) {
    await db.patch(existing._id, details);
    return existing._id;
  }
  return await db.insert("userDetails", details);
});

// Get user details
export const getUserDetails = query(async ({ db }) => {
  return await db.query("userDetails").first();
});
