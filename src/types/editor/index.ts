import type { JSONContent } from "@tiptap/core";

export type PromptAction = "askAI" | "makeResearch" | "createTodo";

export type SecondaryAction = "templates" | "import";

export type PromptShortcut = {
  label: string;
  action: PromptAction;
  icon: string;
};

export type SecondaryShortcut = {
  label: string;
  action: SecondaryAction;
  icon: string;
  cta: string;
};

export type TemplateDefinition = {
  id: string;
  name: string;
  content: JSONContent;
};
