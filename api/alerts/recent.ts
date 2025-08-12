import type { VercelRequest, VercelResponse } from "@vercel/node";
const g = global as any;
export default async (req: VercelRequest, res: VercelResponse) => {
  const key = req.headers["x-atlas-key"];
  if (!process.env.ATLAS_ALERTS_KEY || key !== process.env.ATLAS_ALERTS_KEY) return res.status(401).json({ ok:false, error:"Unauthorized" });
  return res.json(g.__ALERTS__ || []);
};
