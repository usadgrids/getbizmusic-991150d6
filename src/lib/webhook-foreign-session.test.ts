import { describe, it, expect } from "vitest";
import { isForeignSession } from "@/routes/api/public/payments/webhook";

describe("isForeignSession", () => {
  it("metadata.business_id set → true", () => {
    expect(isForeignSession({ metadata: { business_id: "a1b2" } })).toBe(true);
  });
  it("client_reference_id set → true", () => {
    expect(isForeignSession({ client_reference_id: "a1b2", metadata: {} })).toBe(true);
  });
  it("typical Get Biz Music session → false", () => {
    expect(isForeignSession({ client_reference_id: null, metadata: { plan: "image_5", order_type: "design" } })).toBe(false);
  });
  it("empty strings → false", () => {
    expect(isForeignSession({ client_reference_id: "", metadata: { business_id: "" } })).toBe(false);
  });
});
