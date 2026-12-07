import { NextResponse } from "next/server";
import { PRICING_TIERS } from "@/data/catalog";

const PAYMENT_LINK_ENV: Record<string, string | undefined> = {
  everyday: process.env.STRIPE_LINK_EVERYDAY,
  vault: process.env.STRIPE_LINK_VAULT,
  studio: process.env.STRIPE_LINK_STUDIO,
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const tierId = typeof body?.tierId === "string" ? body.tierId : "vault";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const tier = PRICING_TIERS.find((t) => t.id === tierId);

    if (!tier || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid tier and email address." },
        { status: 400 }
      );
    }

    const checkoutUrl = PAYMENT_LINK_ENV[tier.id];
    if (checkoutUrl) {
      const separator = checkoutUrl.includes("?") ? "&" : "?";
      return NextResponse.json({
        ok: true,
        checkoutUrl: `${checkoutUrl}${separator}prefilled_email=${encodeURIComponent(email)}`,
      });
    }

    return NextResponse.json({
      ok: true,
      message: `Checkout is wired and ready! Set STRIPE_LINK_${tier.id.toUpperCase()} in .env.local to redirect ${email} straight to instant ${tier.name} (${tier.price}) delivery.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to initialize checkout." },
      { status: 500 }
    );
  }
}
