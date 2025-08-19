import prisma from "../utils/prisma.js";
// --- Templates API --- //

// Create a new case template
export const createTemplate = async (req, res) => {
  try {
    const { name, description, fields } = req.body;
    const template = await prisma.caseTemplate.create({
      data: { name, description, fields },
    });
    res.json(template);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create template" });
  }
};

// Get all templates
export const getTemplate = async (req, res) => {
  const templates = await prisma.caseTemplate.findMany();
  res.json(templates);
};
