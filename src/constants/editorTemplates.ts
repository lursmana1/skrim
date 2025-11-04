import type {
  PromptShortcut,
  SecondaryShortcut,
  TemplateDefinition,
} from "../types/editor";

export const PROMPT_SHORTCUTS: PromptShortcut[] = [
  {
    label: "Ask AI",
    action: "askAI",
    icon: "./images/sparkle.svg",
  },
  {
    label: "Make Research",
    action: "makeResearch",
    icon: "./images/search.svg",
  },
  {
    label: "Create To-Do List",
    action: "createTodo",
    icon: "./images/checksquare.svg",
  },
];

export const SECONDARY_ACTIONS: SecondaryShortcut[] = [
  {
    label: "Templates",
    action: "templates",
    icon: "./images/servicebell.svg",
    cta: "View",
  },
  {
    label: "Import",
    action: "import",
    icon: "./images/download.svg",
    cta: "Upload",
  },
];

export const TEMPLATES: TemplateDefinition[] = [
  {
    id: "project-plan",
    name: "Project Plan",
    content: {
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: { level: 1 },
          content: [{ type: "text", text: "Project Plan" }],
        },
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "Outline the project objectives, milestones, and owners.",
            },
          ],
        },
        {
          type: "bulletList",
          content: [
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "Goal" }],
                },
              ],
            },
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "Milestones" }],
                },
              ],
            },
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "Risks" }],
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "product-spec",
    name: "Product Spec",
    content: {
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: { level: 1 },
          content: [{ type: "text", text: "Product Requirements" }],
        },
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "Summarize the problem, solution, and metrics of success.",
            },
          ],
        },
        {
          type: "heading",
          attrs: { level: 2 },
          content: [{ type: "text", text: "User Stories" }],
        },
        {
          type: "orderedList",
          content: [
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "As a user..." }],
                },
              ],
            },
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "As an admin..." }],
                },
              ],
            },
          ],
        },
        {
          type: "heading",
          attrs: { level: 2 },
          content: [{ type: "text", text: "Open Questions" }],
        },
        { type: "paragraph", content: [{ type: "text", text: "" }] },
      ],
    },
  },
  {
    id: "meeting-notes",
    name: "Meeting Notes",
    content: {
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: { level: 1 },
          content: [{ type: "text", text: "Meeting Notes" }],
        },
        {
          type: "paragraph",
          content: [{ type: "text", text: "Date: " }],
        },
        {
          type: "paragraph",
          content: [{ type: "text", text: "Attendees: " }],
        },
        {
          type: "bulletList",
          content: [
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "Topic 1" }],
                },
              ],
            },
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "Topic 2" }],
                },
              ],
            },
          ],
        },
        {
          type: "heading",
          attrs: { level: 2 },
          content: [{ type: "text", text: "Action Items" }],
        },
        {
          type: "taskList",
          content: [
            {
              type: "taskItem",
              attrs: { checked: false },
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "Follow up with..." }],
                },
              ],
            },
          ],
        },
      ],
    },
  },
];
