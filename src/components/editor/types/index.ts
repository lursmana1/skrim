import type { Editor } from "@tiptap/react";
import type {
  PromptShortcut,
  SecondaryShortcut,
  TemplateDefinition,
} from "../../../types/editor";

export type HeroPanelProps = {
  showPrompts: boolean;
  prompts: PromptShortcut[];
  secondary: SecondaryShortcut[];
  templates: TemplateDefinition[];
  templatesOpen: boolean;
  onPromptClick: (action: PromptShortcut["action"]) => void;
  onSecondaryClick: (action: SecondaryShortcut["action"]) => void;
  onTemplateSelect: (templateId: string) => void;
  isPinned?: boolean;
  editor: Editor | null;
};
