/** Tiny event bus so any button on the page can open the assistant, optionally with a question. */
export const ASSISTANT_EVENT = 'assistant:open';

export function openAssistant(question?: string | unknown) {
  window.dispatchEvent(
    new CustomEvent(ASSISTANT_EVENT, { detail: typeof question === 'string' ? question : undefined }),
  );
}
