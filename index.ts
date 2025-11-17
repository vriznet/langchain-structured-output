import 'dotenv/config';
import { createAgent, HumanMessage, toolStrategy } from 'langchain';
import * as z from 'zod/v3';

const ProductRating = z.object({
  rating: z.number().min(1).max(5).describe('Rating from 1-5'),
  comment: z.string().describe('Review comment'),
});

const agent = createAgent({
  model: 'openai:gpt-5',
  tools: [],
  responseFormat: toolStrategy([ProductRating]),
});

(async () => {
  const result = await agent.invoke({
    messages: [new HumanMessage('Parse this: Amazing product, 10/10!')],
  });

  console.log(result);
})();
