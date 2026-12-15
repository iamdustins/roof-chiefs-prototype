import assert from "node:assert/strict";
import test from "node:test";

const url = "http://127.0.0.1:3000/api/leads";
function submit(body) {
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

const inquiry = {
  demoMode: true,
  service: "roofing",
  inspectionExperience: "Information Only",
  preferredContactMethod: "Email",
  email: "test@example.com",
};
const visit = {
  ...inquiry,
  name: "Casey Example",
  inspectionExperience: "Inspection Without a Meeting",
  propertyType: "Residential",
  address: "102 Fictional Lane, Austin, TX 78701",
  addressVerificationStatus: "Manual",
  branchId: "austin",
  preferredDate: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10),
  preferredWindow: "Morning (8:00 AM – 12:00 PM)",
  homeownerPresence: "No",
  arrivalNotification: "None",
  findingsDeliveryMethod: "Email",
  propertyAccessAuthorized: true,
  estimateRequested: true,
};

test("information only needs a usable contact and no visit fields", async () => {
  const { lead } = await (await submit(inquiry)).json();
  assert.equal(lead.appointmentStatus, "Not requested");
  assert.equal(lead.salesFollowUpPreference, "No");
  assert.equal(lead.address, undefined);
  assert.equal((await submit({ ...inquiry, email: "bad" })).status, 400);
  const phone = {
    ...inquiry,
    email: undefined,
    preferredContactMethod: "Text",
  };
  assert.equal((await submit(phone)).status, 400);
  assert.equal((await submit({ ...phone, phone: "210-555-0123" })).status, 200);
});

test("invalid, unverified, or unauthorized requests cannot bypass validation", async () => {
  for (const changes of [
    { address: "Austin, TX" },
    { address: "102 Example Rd, Austin, TX" },
    { addressVerificationStatus: "Verified" },
    { preferredDate: "2000-01-01" },
    { preferredDate: "2099-02-29" },
    { preferredWindow: "" },
    { propertyAccessAuthorized: false },
    { propertyAccessAuthorized: "true" },
    { homeownerPresence: "" },
    { arrivalNotification: "Text" },
    { findingsDeliveryMethod: "Text" },
    { demoMode: false },
    { status: "Won" },
    { appointmentStatus: "Confirmed" },
    { service: "fake" },
    { assignedRepresentative: "Sales" },
    { salesFollowUpPreference: true },
  ]) {
    assert.equal(
      (await submit({ ...visit, ...changes })).status,
      400,
      JSON.stringify(changes),
    );
  }
});

test("stateless intake, read-only sample list and no CRM/calendar output", async () => {
  const { lead } = await (await submit(visit)).json();
  assert.equal(lead.demoMode, true);
  assert.equal(lead.appointmentStatus, "Requested");
  assert.equal(lead.addressVerificationStatus, "Manual");
  assert.equal(lead.googleCalendarUrl, undefined);
  assert.equal(lead.crmSyncStatus, undefined);
  const response = await fetch(url);
  const { leads } = await response.json();
  assert.equal(leads.length, 4);
  assert.ok(
    leads.every((row) => row.isDemoSeed && row.demoMode && row.id !== lead.id),
  );
  assert.equal(
    (
      await fetch(url, {
        method: "PATCH",
        body: JSON.stringify({ id: "seed-1", status: "Won" }),
      })
    ).status,
    405,
  );
});

test("autocomplete only matches sample data and respects the whole query", async () => {
  const lookup = async (q) =>
    (
      await (
        await fetch(
          "http://127.0.0.1:3000/api/address-lookup?q=" + encodeURIComponent(q),
        )
      ).json()
    ).results;
  assert.deepEqual(await lookup("999999 Missing Street, Austin"), []);
  const [match] = await lookup("101 Sample Oak");
  assert.equal(match.branchId, "san-antonio");
  const res = await submit({
    ...visit,
    address: match.formattedAddress,
    addressVerificationStatus: "Verified",
    branchId: match.branchId,
  });
  assert.equal(res.status, 200);
});

test("manual street addresses retain unit numbers and punctuation", async () => {
  for (const address of [
    "100 Example Drive, Apt 7B, Austin, TX 78701",
    "123 Fictional Court Austin TX 78701",
    "123 Fictional Court #5, Austin TX 78701-1234",
  ]) {
    const response = await submit({ ...visit, address });
    assert.equal(response.status, 200, address);
    assert.equal((await response.json()).lead.address, address);
  }
});

function suggest(prefix) {
  return fetch(new URL("/api/address-lookup", url), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prefix }),
  });
}

test("map lookup rejects complete addresses, units and non-street queries", async () => {
  for (const prefix of [
    null,
    "Austin",
    "1100",
    "1100 Main Apt 2",
    "1100 Main, Austin, TX 78701",
    "1100 Main Austin TX 78701",
    "1100 Main #4",
    "1100 " + "x".repeat(60),
  ]) {
    const response = await suggest(prefix);
    assert.equal(response.status, 400);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    assert.deepEqual(await response.json(), { results: [] });
  }
});

test(
  "live suggestions match the street prefix and include a Texas city and ZIP",
  { skip: process.env.TEST_LIVE_MAPS !== "1" },
  async () => {
    const response = await suggest("1100 Cong");
    assert.equal(response.status, 200);
    const { results } = await response.json();
    assert.ok(results.length > 0 && results.length <= 5);
    assert.equal(new Set(results).size, results.length);
    for (const address of results) {
      assert.match(address, /^1100 Cong[^,]*, [^,]+, TX \d{5}(-\d{4})?$/i);
    }
  },
);

test(
  "spelling out a street suffix keeps the same abbreviated map result",
  { skip: process.env.TEST_LIVE_MAPS !== "1" },
  async () => {
    for (const suffix of ["Ave", "Avenu", "Avenue"]) {
      const response = await suggest("1100 Congress " + suffix);
      assert.equal(response.status, 200);
      const { results } = await response.json();
      assert.ok(
        results.includes("1100 Congress Ave, Austin, TX 78701"),
        suffix,
      );
      for (const address of results) {
        assert.match(address, /^1100 Congress Ave(?:nue)?\b/i);
      }
    }
  },
);

test("a no-call inspection accepts email or text, never a phone call", async () => {
  const emailOnly = { ...visit, noCalls: true };
  const { lead } = await (await submit(emailOnly)).json();
  assert.equal(lead.noCalls, true);
  assert.equal(lead.callbackRequested, false);
  assert.equal(lead.phone, "");
  assert.equal(lead.salesFollowUpPreference, "No");
  assert.equal(lead.appointmentStatus, "Requested");
  const textOnly = {
    ...emailOnly,
    preferredContactMethod: "Text",
    arrivalNotification: "Text",
    findingsDeliveryMethod: "Text",
    email: "",
    phone: "210-555-0110",
  };
  assert.equal((await submit(textOnly)).status, 200);
  for (const change of [
    { preferredContactMethod: "Phone" },
    { arrivalNotification: "Phone" },
    { noCalls: "yes" },
    { propertyAccessAuthorized: false },
  ]) {
    assert.equal((await submit({ ...textOnly, ...change })).status, 400);
  }
});
