import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';

import type { AiMessage } from '../model/ai-types';
import { AiConversationView } from './AiConversationView';

it('首条消息取代整个空状态', () => {
  const emptyState = { title: '我能帮你做什么？', description: '告诉我你想完成的任务' };
  const render = (messages: AiMessage[]) =>
    renderToStaticMarkup(
      <AiConversationView
        messages={messages}
        emptyState={emptyState}
        providerName="AI"
        running={false}
        streamText=""
        runParts={[]}
        pendingApproval={null}
        approvalSubmitting={false}
        notice={null}
        onRetry={() => undefined}
        onResolveApproval={() => undefined}
      />
    );

  const empty = render([]);
  expect(empty).toContain(emptyState.title);
  expect(empty).toContain(emptyState.description);
  expect(empty).toContain('role="status"');
  expect(empty).toContain('aria-live="polite"');
  expect(empty).toContain('aria-atomic="true"');
  expect(empty).toContain('viewBox="0 0 96 96"');

  const conversation = render([{ id: '1', role: 'user', content: '解释这条命令', createdAt: 1 }]);
  expect(conversation).toContain('解释这条命令');
  expect(conversation).not.toContain(emptyState.title);
  expect(conversation).not.toContain('viewBox="0 0 96 96"');
});
