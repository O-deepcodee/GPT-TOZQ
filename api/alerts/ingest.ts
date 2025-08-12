import type { VercelRequest, VercelResponse } from "@vercel/node";
type Alert = { id?: string; symbol?: string; interval?: string; type?: string; close?: number; atr_h4?: number; receivedAt: string };
const MAX = 200, g = global as any;
g.__ALERTS__ = g.__ALERTS__ || [] as Alert[];
export default async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "POST") return res.status(405).json({ ok:false, error:"Method Not Allowed" });
  const a: Alert = { ...(typeof req.body === "object" ? req.body : {}), receivedAt: new Date().toISOString() };
  g.__ALERTS__.unshift(a); if (g.__ALERTS__.length > MAX) g.__ALERTS__.length = MAX;
  return res.json({ ok:true });
};
