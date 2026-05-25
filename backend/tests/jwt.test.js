import { describe, it, expect, beforeAll } from "vitest";
import { jwtSignToken, jwtVerifyToken } from "../jwt_handles.js";

beforeAll(() => {
  process.env.JWT_ACCESS_SECRET = "test_secret";
});

describe("jwtSignToken", () => {
  it("returnerer en string", () => {
    const token = jwtSignToken(1);
    expect(typeof token).toBe("string");
  });

  it("returnerer ikke en tom string", () => {
    const token = jwtSignToken(1);
    expect(token.length).toBeGreaterThan(0);
  });
});

describe("jwtVerifyToken", () => {
  it("verificerer et gyldigt token og returnerer payload", () => {
    const token = jwtSignToken(42);
    const decoded = jwtVerifyToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded.userId).toBe(42);
  });

  it("returnerer null for et ugyldigt token", () => {
    const result = jwtVerifyToken("ugyldig.token.her");
    expect(result).toBeNull();
  });
});
