// take input and query, add tools
// pass the final response to the next node (return)

import "dotenv";
import { GoogleGenAI } from "@google/genai";
import { pool } from "../../config/dbConfig.js";
import {
  power_tool,
  product_tool,
  response_tool,
  sum_tool,
  telegram_tool,
} from "./aiTools.js";
import {
  powerFunctionCall,
  productFunctionCall,
  responseFunctionCall,
  sumFunctionCall,
  telegramFunctionCall,
} from "./aiFunctionDeclarations.js";

interface Input {
  node: any;
  incomingMap: Map<string, string[]>;
  output: Map<string, any>;
}

const toolFunctions = {
  sum_tool,
  product_tool,
  power_tool,
  response_tool,
  telegram_tool,
};

const tools = [
  {
    functionDeclarations: [
      sumFunctionCall,
      productFunctionCall,
      powerFunctionCall,
      responseFunctionCall,
      telegramFunctionCall,
    ],
  },
];

export const aiAgentExecutor = async ({ node, incomingMap, output }: Input) => {
  // input -> form data, user_query, tools (pre-defined for now)
  // credentials -> API_KEY, model=`gemini-2.5-flash`

  // take data from all parents node here
  // get credential and create an instance of genai

  console.log("ai_agent executing...");
  const credId = node.data.credentialId;

  try {
    // get output from all parent node
    const parents = incomingMap.get(node.id);
    const parentOutput: Record<string, any> = {};
    parents?.forEach((pId) => {
      parentOutput[pId] = output.get(pId);
    });

    // should be taken from user
    const userQuery = `
        You are an AI agent with access to the following tools: sum_tool, product_tool, power_tool, response_tool, telegram_tool.
        Given the following input data from previous nodes:
          
        ${JSON.stringify(parentOutput)}
          
        Use the telegram_tool to generate a telegram message.
        The telegram_tool requires the fields: Username, Email, Contact.
        Fill them based on the input above.
        [NOTE: Do not call a tool with the same arguments that have already been executed, 
        instead use the response directly of that tool.].
      `;

    // get the respective credentials
    const { rows } = await pool.query(
      `SELECT * FROM credential_schema.credential WHERE id = $1;`,
      [credId]
    );

    const apiKey = rows[0].data.api_key;
    const ai = new GoogleGenAI({ apiKey });

    let contents = [
      {
        role: "user",
        parts: [{ text: userQuery }],
      },
    ];

    let retry = 0;
    let maxRetry = 10;

    // for multiple tool calls
    while (retry < maxRetry) {
      const result = await ai.models.generateContent({
        model: process.env.MODEL as string,
        contents,
        config: { tools },
      });

      if (result.functionCalls && result.functionCalls.length > 0) {
        const functionCall = result.functionCalls[0];

        if (!functionCall) {
          return result.text;
        }

        const { name, args } = functionCall;

        // @ts-ignore
        if (!toolFunctions[name]) {
          throw new Error(`unknown function call: ${name}`);
        }

        // @ts-ignore
        const toolResponse = toolFunctions[name](args);
        const functionResponsePart = {
          name: functionCall.name,
          response: {
            result: toolResponse,
          },
        };

        contents.push({
          role: "model",
          parts: [
            {
              // @ts-ignore
              functionCall,
            },
          ],
        });

        contents.push({
          role: "user",
          parts: [
            {
              // @ts-ignore
              functionResponse: functionResponsePart,
            },
          ],
        });
      } else {
        console.log(result.text);
        return result.text;
      }

      retry++;
    }

    return "[AI did not produce final text after retries]";
  } catch (error) {
    console.error("ai agent execution error", error);
  }
};
