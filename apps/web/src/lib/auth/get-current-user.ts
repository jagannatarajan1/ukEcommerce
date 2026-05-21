import { prisma } from "@repo/db";
import { createClient } from "@/lib/supabase/server";

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  return prisma.appUser.findUnique({
    where: { authUserId: user.id },
    include: {
      memberships: {
        where: { isActive: true },
        include: { shop: true },
      },
    },
  });
}
