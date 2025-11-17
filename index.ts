import 'dotenv/config';
import { createAgent, HumanMessage } from 'langchain';
import * as z from 'zod/v3';
import { ZodSchema } from 'zod/v3';

type ResponseFormat<StructuredResponseT = { title: string; content: string }> =
  | ZodSchema<StructuredResponseT> // a Zod schema
  | Record<string, unknown>; // a JSON schema

const structuredSchema: ResponseFormat = z.object({
  title: z.string().describe('The title of the article'),
  content: z.string().describe('The main content of the article'),
});

const agent = createAgent({
  model: 'openai:gpt-4o',
  responseFormat: structuredSchema,
});

(async () => {
  const response = await agent.invoke({
    messages: [
      new HumanMessage(
        'Write a short article about the benefits of TypeScript.'
      ),
    ],
  });
  console.log('Structured Response:', response);
})();
