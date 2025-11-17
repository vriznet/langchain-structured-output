import 'dotenv/config';
import { createAgent, HumanMessage, tool, toolStrategy } from 'langchain';
import * as z from 'zod/v3';

const MeetingAction = z.object({
  task: z.string().describe('The specific task to be completed'),
  assignee: z.string().describe('Person responsible for the task'),
  priority: z.enum(['low', 'medium', 'high']).describe('Priority level'),
});

const meetingActionTool = tool(
  ({ task, assignee, priority }) => {
    return `Action item added: "${task}" assigned to ${assignee} with ${priority} priority.`;
  },
  {
    name: 'meeting_action_tool',
    description:
      'Capture and store meeting action items with task details, assignee, and priority.',
    schema: MeetingAction,
  }
);

const agent = createAgent({
  model: 'openai:gpt-5',
  tools: [meetingActionTool],
  responseFormat: toolStrategy(MeetingAction, {
    toolMessageContent: 'Action item captured and added to meeting notes!',
  }),
});

(async () => {
  const response = await agent.invoke(
    {
      messages: [
        new HumanMessage(
          `From our meeting: Sarah needs to update the project timeline as soon as possible`
        ),
      ],
    },
    {
      configurable: { thread_id: '1' },
    }
  );
  console.log(response);
})();
