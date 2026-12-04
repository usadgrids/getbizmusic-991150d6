import { describe, expect, it, vi } from "vitest";
import { CARD_CHECKOUT_ENABLED, CARD_PAUSED_MESSAGE } from "@/lib/card-checkout";
// @ts-expect-error TanStack generates this server-handler module during the Vite transform.
import { createQuickPayCheckout_createServerFn_handler as quickPayHandler } from "@/lib/quickpay.functions?tss-serverfn-split";
import { runWithStartContext } from "@tanstack/start-storage-context";

const stripeMock = vi.hoisted(() => ({ createStripeClient: vi.fn() }));

vi.mock("@/lib/stripe.server", () => ({
  createStripeClient: stripeMock.createStripeClient,
  getStripeErrorMessage: (error: unknown) => error instanceof Error ? error.message : "Stripe request failed",
}));


describe("card checkout pause", () => {
  it("keeps card checkout disabled", () => {
    expect(CARD_CHECKOUT_ENABLED).toBe(false);
  });

  it("rejects Quick Pay card checkout before calling Stripe", async () => {
    await expect(runWithStartContext({
      request: new Request("https://www.getbizmusic.com/quick-pay"),
      getRouter: () => { throw new Error("Router is not needed for this guard test"); },
      startOptions: {},
      contextAfterGlobalMiddlewares: {},
      executedRequestMiddlewares: new Set(),
      handlerType: "serverFn",
    }, async () => {
      const response = await quickPayHandler({
        data: {
          businessName: "Test Business",
          ownerName: "Test Owner",
          email: "owner@example.com",
          phone: "619-555-1212",
          returnUrl: "https://www.getbizmusic.com/quick-pay",
          environment: "sandbox",
        },
      });
      if (response.error) throw response.error;
      return response.result;
    })).rejects.toThrow(CARD_PAUSED_MESSAGE);
    expect(stripeMock.createStripeClient).not.toHaveBeenCalled();
  });
});
