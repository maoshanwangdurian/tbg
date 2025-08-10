"use server";

import { generateImposterScenarios, GenerateImposterScenariosInput } from "@/ai/flows/generate-imposter-scenarios";
import { categorizeImposterScenarios } from "@/ai/flows/categorize-imposter-scenarios";

export interface Scenario {
  text: string;
  category: string;
  suitability: string;
}

export async function generateScenariosAction(input: GenerateImposterScenariosInput): Promise<Scenario[]> {
  try {
    const { scenarios } = await generateImposterScenarios(input);

    if (!scenarios || scenarios.length === 0) {
      return [];
    }

    const categorizedScenarios = await Promise.all(
      scenarios.map(async (scenarioText) => {
        try {
          const categorization = await categorizeImposterScenarios({ scenario: scenarioText });
          return {
            text: scenarioText,
            category: categorization.category,
            suitability: categorization.suitability,
          };
        } catch (error) {
          console.error(`Failed to categorize scenario: "${scenarioText}"`, error);
          // Return a default structure on failure so Promise.all doesn't reject
          return {
            text: scenarioText,
            category: "Uncategorized",
            suitability: "Could not be analyzed.",
          };
        }
      })
    );

    return categorizedScenarios;
  } catch (error) {
    console.error("Failed to generate scenarios:", error);
    throw new Error("An error occurred while generating scenarios. Please try again.");
  }
}
