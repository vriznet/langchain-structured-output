import 'dotenv/config';
import { createAgent, HumanMessage, toolStrategy } from 'langchain';
import * as z from 'zod/v3';

const ProductReview = z.object({
  rating: z.number().min(1).max(5).optional(),
  sentiment: z.enum(['positive', 'neutral', 'negative']),
  keyPoints: z
    .array(z.string())
    .describe('The key points of the review. Lowercase, 1-3 words each.'),
});

const agent = createAgent({
  model: 'openai:gpt-5',
  tools: [
    /* ... */
  ],
  responseFormat: toolStrategy(ProductReview),
});

(async () => {
  const response = await agent.invoke({
    messages: [
      new HumanMessage(
        `Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'`
      ),
    ],
  });
  console.log('Structured Response:', response.structuredResponse);
})();
