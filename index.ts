import 'dotenv/config';
import { createAgent, HumanMessage, toolStrategy } from 'langchain';
import * as z from 'zod/v3';

const ContactInfo = z.object({
  name: z.string().describe(`Person's name`),
  email: z.string().email().describe(`Email address`),
});

const EventDetails = z.object({
  event_name: z.string().describe(`Name of the event`),
  date: z.string().describe('Event date'),
});

const agent = createAgent({
  model: 'openai:gpt-5',
  tools: [],
  responseFormat: toolStrategy([ContactInfo, EventDetails]),
});

(async () => {
  const result = await agent.invoke({
    messages: [
      new HumanMessage(
        'Extract info: John Doe (john@email.com) is organizing Tech Conference on March 15th'
      ),
    ],
  });

  console.log(result);
})();
