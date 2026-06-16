import { getStore } from "@netlify/blobs";

export default async (req) => {
  const store = getStore("bindora");
  const KEY = "bookings";

  try {
    if (req.method === "GET") {
      const data = await store.get(KEY, { type: "json" });
      return Response.json(data || {});
    }

    if (req.method === "POST") {
      const { slotKey, name } = await req.json();

      if (!slotKey || !name || typeof name !== "string" || !name.trim()) {
        return Response.json({ error: "Missing slot or name" }, { status: 400 });
      }

      const current = (await store.get(KEY, { type: "json" })) || {};

      if (current[slotKey] && current[slotKey].status !== 'cancelled') {
        return Response.json(
          { error: `Slot already booked`, bookings: current },
          { status: 409 }
        );
      }

      current[slotKey] = {
        name: name.trim().slice(0, 40),
        status: 'pending',
        bookedAt: new Date().toISOString()
      };
      await store.setJSON(KEY, current);

      return Response.json({ success: true, bookings: current });
    }

    if (req.method === "PUT") {
      const { slotKey, status } = await req.json();

      if (!slotKey || !status) {
        return Response.json({ error: "Missing slot or status" }, { status: 400 });
      }

      const current = (await store.get(KEY, { type: "json" })) || {};

      if (!current[slotKey]) {
        return Response.json({ error: "Booking not found" }, { status: 404 });
      }

      current[slotKey].status = status;
      await store.setJSON(KEY, current);

      return Response.json({ success: true, bookings: current });
    }

    return new Response("Method not allowed", { status: 405 });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
};

export const config = {
  path: "/api/bookings"
};
