import 'dotenv/config';
import { createAgent, HumanMessage, providerStrategy } from 'langchain';
import * as z from 'zod/v3';

const ContactInfo = z.object({
  name: z.string().describe('The name of the person'),
  email: z.string().email().describe('The email address of the person'),
  phone: z.string().describe('The phone number of the person'),
});

const agent = createAgent({
  model: 'openai:gpt-4o',
  responseFormat: providerStrategy(ContactInfo),
});

(async () => {
  const response = await agent.invoke({
    messages: [
      new HumanMessage(
        'Extract contact info from: John Doe, john@example.com, (555) 123-4567'
      ),
    ],
  });
  console.log('Structured Response:', response.structuredResponse);
})();
