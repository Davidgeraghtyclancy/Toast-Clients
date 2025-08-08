
import { NextApiRequest, NextApiResponse } from "next";
import postmark from "postmark";

const EMAIL_FROM = process.env.EMAIL_FROM || "";
const EMAIL_API_KEY = process.env.EMAIL_API_KEY || "";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") { res.status(405).end(); return; }
  const { to, subject, wins, nextWeek, risks, links } = req.body;
  if (!to) { res.status(400).json({ error: "Missing recipient" }); return; }
  if (!EMAIL_API_KEY || !EMAIL_FROM) { res.status(500).json({ error: "Email is not configured" }); return; }
  const client = new postmark.ServerClient(EMAIL_API_KEY);
  const html = `
    <h2>This week at a glance</h2>
    <p><strong>Wins</strong><br/>${wins || ""}</p>
    <p><strong>Next week</strong><br/>${nextWeek || ""}</p>
    <p><strong>Risks or blockers</strong><br/>${risks || ""}</p>
    <p><strong>Links</strong><br/>${links || ""}</p>
  `;
  await client.sendEmail({ From: EMAIL_FROM, To: to, Subject: subject || "Weekly update", HtmlBody: html });
  res.json({ ok: true });
}
