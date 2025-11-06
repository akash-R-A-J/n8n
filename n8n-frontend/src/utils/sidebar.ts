// triggers {type, label, description}
export const triggers = [
  {
    id: "manual",
    title: "manual",
    type: "trigger",
    label: "Trigger Manually",
    description:
      "Runs the flow on clicking a button in n8n. Good for getting started",
  },

  {
    id: "webhook",
    title: "webhook",
    type: "trigger",
    label: "On Webhook Call",
    description: "Runs the flow on receiving an HTTP request",
  },

  {
    id: "google_form",
    title: "google_form",
    type: "trigger",
    label: "On Form Submisson",
    description:
      "Generate webforms in n8n and pass their responses to the workflow",
  },

  {
    id: "receive_gmail",
    title: "receive_gmail",
    type: "trigger",
    label: "On Gmail Message",
    description: "Triggers when a message is received",
  },
];

// actions
export const actions = [
  {
    id: "ai_agent",
    type: "action",
    label: "AI Agent",
    title: "ai_agent",
    description:
      "Generate an action plan and execute it. Can use external tools.",
  },

  {
    id: "send_email",
    title: "send_email",
    type: "action",
    label: "Send Email",
    description: "Send an email.",
  },

  {
    id: "send_telegram_message",
    title: "send_telegram_message",
    type: "action",
    label: "Send Telegram Message",
    description: "Send a telegram message.",
  },
  
  // TODO: add if_else
];
