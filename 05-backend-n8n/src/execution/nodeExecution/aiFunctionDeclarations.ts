import type { FunctionDeclaration } from "@google/genai";

export const sumFunctionCall: FunctionDeclaration = {
  name: "sum_tool",
  description:
    "this tool is used to add two numbers or find sum of two numbers.",
  parametersJsonSchema: {
    type: "object",
    properties: {
      a: {
        type: "number",
      },
      b: {
        type: "number",
      },
    },
    required: ["a", "b"],
  },
};

export const productFunctionCall: FunctionDeclaration = {
  name: "product_tool",
  description:
    "this tool is used to find product or multiplication of two numbers.",
  parametersJsonSchema: {
    type: "object",
    properties: {
      a: {
        type: "number",
      },
      b: {
        type: "number",
      },
    },
    required: ["a", "b"],
  },
};

export const powerFunctionCall: FunctionDeclaration = {
  name: "power_tool",
  description:
    "this tool is used to find power of a number given the power, for exmaple, a=2, b=3, it will return a to the power b, which will be 8.",
  parametersJsonSchema: {
    type: "object",
    properties: {
      a: {
        type: "number",
      },
      b: {
        type: "number",
      },
    },
    required: ["a", "b"],
  },
};

export const responseFunctionCall: FunctionDeclaration = {
  name: "response_tool",
  description:
    "this tool is used to craft response from the submitted form response, to be sent to the form users",
  parametersJsonSchema: {
    type: "object",
    properties: {
      username: {
        type: "string",
      },
      email: {
        type: "string",
      },
      contact: {
        type: "string",
      },
    },
    required: ["username", "email", "contact"],
  },
};

export const telegramFunctionCall: FunctionDeclaration = {
  name: "telegram_tool",
  description:
    "this tool is used to create a telegram message summary given an object data with field Username, Email, and Contact",
  parametersJsonSchema: {
    type: "object",
    properties: {
      Username: {
        type: "string",
      },
      Email: {
        type: "string",
      },
      Contact: {
        type: "string",
      },
    },
    required: ["Username", "Email", "Contact"],
  },
};
