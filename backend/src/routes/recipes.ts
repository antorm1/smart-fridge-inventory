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

const recipeSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  prepMinutes: z.number().optional(),
  cookMinutes: z.number().optional(),
  servings: z.number().optional(),
  items: z.array(z.object({ name: z.string(), quantity: z.number().optional(), unit: z.string().optional() })).optional(),
});

router.get("/", async (req, res) => {
  const recipes = await prisma.recipe.findMany({
    where: { userId: req.userId },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(recipes);
});

router.post("/", async (req, res) => {
  try {
    const data = recipeSchema.parse(req.body);
    const recipe = await prisma.recipe.create({
      data: {
        userId: req.userId,
        title: data.title,
        description: data.description,
        prepMinutes: data.prepMinutes,
        cookMinutes: data.cookMinutes,
        servings: data.servings,
        items: { create: data.items?.map((item) => item) ?? [] },
      },
      include: { items: true },
    });
    res.status(201).json(recipe);
  } catch (err) {
    if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
    res.status(500).json({ error: "Failed to save recipe" });
  }
});

export default router;
