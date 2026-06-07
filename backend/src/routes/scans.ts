import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

const authenticate = async (req: any, res: any, next: any) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  const token = auth.slice(7);
  try {
    const jwt = await import("jsonwebtoken");
    const payload = jwt.verify(token, process.env.JWT_SECRET || "change-me") as { userId: string };
    req.userId = payload.userId;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

router.use(authenticate);

router.post("/ingest", async (req, res) => {
  try {
    const { items, pantryId } = req.body as {
      items: { name: string; category?: string; confidence?: number; quantity?: number; unit?: string }[];
      pantryId?: string;
    };

    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: "No items provided" });

    const pantry = await prisma.pantry.findFirst({
      where: pantryId ? { id: pantryId, userId: req.userId } : { userId: req.userId },
    });
    if (!pantry) return res.status(404).json({ error: "Pantry not found" });

    const scan = await prisma.scan.create({
      data: {
        userId: req.userId,
        pantryId: pantry.id,
        itemsFound: items.length,
        itemsAdded: items.length,
      },
    });

    const created = [];
    for (const item of items) {
      const existing = await prisma.pantryItem.findFirst({
        where: { pantryId: pantry.id, name: { equals: item.name, mode: "insensitive" }, status: "active" },
      });

      if (existing) {
        await prisma.scanItem.create({ data: { scanId: scan.id, pantryItemId: existing.id, name: item.name, category: item.category, confidence: item.confidence ?? 0.9, status: "updated" } });
        await prisma.pantryItem.update({ where: { id: existing.id }, data: { lastScannedAt: new Date(), quantity: item.quantity ?? existing.quantity, unit: item.unit ?? existing.unit } });
      } else {
        const createdItem = await prisma.pantryItem.create({
          data: { pantryId: pantry.id, name: item.name, category: item.category ?? "other", quantity: item.quantity ?? 1, unit: item.unit, confidence: item.confidence ?? 0.9, source: "scan" },
        });
        await prisma.scanItem.create({ data: { scanId: scan.id, pantryItemId: createdItem.id, name: item.name, category: item.category, confidence: item.confidence ?? 0.9, status: "new" } });
        created.push(createdItem);
      }
    }

    res.status(201).json(scan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to process scan" });
  }
});

export default router;
