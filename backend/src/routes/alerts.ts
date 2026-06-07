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

router.get("/", async (req, res) => {
  const alerts = await prisma.alert.findMany({
    where: { userId: req.userId, isRead: false },
    include: { pantryItem: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(alerts);
});

router.patch("/:id/read", async (req, res) => {
  await prisma.alert.updateMany({ where: { id: req.params.id, userId: req.userId }, data: { isRead: true } });
  res.json({ status: "ok" });
});

export default router;
