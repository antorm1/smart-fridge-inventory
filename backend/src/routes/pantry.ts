import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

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

const itemSchema = z.object({
  name: z.string().min(2),
  category: z.string().default("other"),
  quantity: z.number().default(1),
  unit: z.string().optional(),
  expiryDate: z.string().datetime().optional(),
  source: z.string().default("manual"),
});

router.get("/", async (req, res) => {
  const [pantries, items] = await Promise.all([
    prisma.pantry.findMany({ where: { userId: req.userId } }),
    prisma.pantryItem.findMany({
      where: { pantry: { userId: req.userId } },
      include: { pantry: true },
      orderBy: { expiryDate: "asc" },
    }),
  ]);
  res.json({ pantries, items });
});

router.post("/", async (req, res) => {
  try {
    const data = itemSchema.parse(req.body);
    const pantry = await prisma.pantry.findFirst({ where: { userId: req.userId } });
    const item = await prisma.pantryItem.create({
      data: {
        pantryId: pantry!.id,
        name: data.name,
        category: data.category,
        quantity: data.quantity,
        unit: data.unit,
        expiryDate: data.expiryDate ? new Date(data.expiryDate) : undefined,
        source: data.source,
      },
    });
    res.status(201).json(item);
  } catch (err) {
    if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
    res.status(500).json({ error: "Failed to add item" });
  }
});

export default router;
