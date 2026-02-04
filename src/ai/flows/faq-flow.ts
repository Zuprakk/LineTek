'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const FaqInputSchema = z.object({
  language: z.enum(['en', 'tr']).describe('The language for the FAQs.'),
});

const FaqOutputSchema = z.object({
  faqs: z.array(
    z.object({
      question: z.string().describe('The frequently asked question.'),
      answer: z.string().describe('The answer to the question.'),
    })
  ).describe('A list of frequently asked questions and their answers.'),
});

export type FaqInput = z.infer<typeof FaqInputSchema>;
export type FaqOutput = z.infer<typeof FaqOutputSchema>;

export async function generateFaqs(input: FaqInput): Promise<FaqOutput> {
  return faqFlow(input);
}

const servicesContext = `
- PCB Design & Custom Circuits: From concept to fabrication-ready files, we design robust, high-quality PCBs and bespoke circuits for your specific needs. We perform signal integrity analysis and specialize in custom circuits that are reliable, cost-effective, and optimized for manufacturing.
- 3D Printing & Rapid Prototyping: Accelerate your development cycle with our fast and precise 3D printing services for mechanical parts and enclosures. We use FDM and SLA technologies.
- Complete System Design: We integrate electronic and mechanical components into a cohesive, fully functional product, ready for market. This includes hardware, firmware, and mechanical co-design.
- Production & Assembly: Reliable, scalable production services, including component sourcing, PCB assembly (SMT and through-hole), soldering, and final wiring.
`;

const prompt = ai.definePrompt({
  name: 'faqPrompt',
  input: { schema: FaqInputSchema },
  output: { schema: FaqOutputSchema },
  prompt: `You are an expert content creator for LineTek, an engineering company specializing in electronic and mechanical development. Your task is to generate a list of 5 to 7 frequently asked questions (FAQs) and their answers based on the company's services.

The response must be in the language specified: {{{language}}}.

Use the following context about LineTek's services to generate the FAQs:
${servicesContext}

The questions should be what a potential customer might ask. The answers should be clear, concise, and professional, highlighting LineTek's expertise and value.`,
});

const faqFlow = ai.defineFlow(
  {
    name: 'faqFlow',
    inputSchema: FaqInputSchema,
    outputSchema: FaqOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
