
import { NextApiRequest, NextApiResponse } from "next";
import { PrismaClient, Priority, TicketStatus } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const { clientId } = req.query;
    const tickets = await prisma.ticket.findMany({ where: clientId ? { clientId: String(clientId) } : {}, orderBy: { createdAt: "desc" } });
    res.json(tickets);
    return;
  }
  if (req.method === "POST") {
    const { clientId, title, description, priority, dueDate, tags, createdBy } = req.body;
    if (!clientId || !title) { res.status(400).json({ error: "clientId and title are required" }); return; }
    const t = await prisma.ticket.create({
      data: {
        clientId,
        title,
        description: description || "",
        priority: (priority || "MEDIUM") as Priority,
        status: "NEW" as TicketStatus,
        dueDate: dueDate ? new Date(dueDate) : null,
        tags: Array.isArray(tags) ? tags : [],
        createdBy: createdBy || "unknown"
      }
    });
    res.status(201).json(t);
    return;
  }
  res.status(405).end();
}
