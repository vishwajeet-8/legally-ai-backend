import prisma from "../utils/prisma.js";
// --- Intakes API --- //

// Create a case intake
export const createIntake = async (req, res) => {
  try {
    const { userId, templateId, data, signed } = req.body;
    const intake = await prisma.caseIntake.create({
      data: { userId, templateId, data, signed },
    });
    res.json(intake);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create intake" });
  }
};

// Get all intakes for a template
export const getIntakes = async (req, res) => {
  const { templateId } = req.params;
  const intakes = await prisma.caseIntake.findMany({
    where: { templateId },
  });
  res.json(intakes);
};
