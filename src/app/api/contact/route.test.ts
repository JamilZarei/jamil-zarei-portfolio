import { describe, expect, it } from "vitest";
import { POST } from "./route";

describe("POST /api/contact", () => {
  it("returns 400 when payload fails validation", async () => {
    const request = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "", email: "bad", message: "short" }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);

    const data = (await response.json()) as {
      ok: boolean;
      errors: Record<string, string>;
    };
    expect(data.ok).toBe(false);
    expect(data.errors.name).toBeDefined();
    expect(data.errors.email).toBeDefined();
    expect(data.errors.message).toBeDefined();
  });

  it("silently ignores honeypot spam submissions with 200", async () => {
    const request = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Spammer",
        email: "spam@bot.test",
        message: "Automated spam message payload",
        website: "https://evil.example",
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(200);
    const data = (await response.json()) as { ok: boolean; delivery: string };
    expect(data.ok).toBe(true);
    expect(data.delivery).toBe("ignored");
  });

  it("returns 200 with mailto-fallback when RESEND_API_KEY is unset", async () => {
    const previousKey = process.env.RESEND_API_KEY;
    delete process.env.RESEND_API_KEY;

    try {
      const request = new Request("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Ali Rezaei",
          email: "ali@company.com",
          subject: "Engineering Role",
          message: "Hello Jamil, we saw your portfolio and would like to connect.",
          locale: "en",
        }),
      });

      const response = await POST(request);
      expect(response.status).toBe(200);

      const data = (await response.json()) as {
        ok: boolean;
        delivery: string;
        mailtoHref: string;
      };
      expect(data.ok).toBe(true);
      expect(data.delivery).toBe("mailto-fallback");
      expect(data.mailtoHref).toContain("mailto:jamilzarei@gmail.com");
    } finally {
      if (previousKey !== undefined) {
        process.env.RESEND_API_KEY = previousKey;
      }
    }
  });
});
