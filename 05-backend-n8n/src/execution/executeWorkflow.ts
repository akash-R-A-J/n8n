import { aiAgentExecutor } from "./nodeExecution/aiAgent.js";
import { telegramMessage } from "./nodeExecution/telegram.js";

export const executeWorkflow = async ({
  workflow,
  nodeId,
  data,
}: {
  workflow: any;
  nodeId: string;
  data: any;
}) => {
  // console.log(nodeId, workflow);
  let result: any; // final output of the workflow

  console.log("executing your workflow");

  const nodes = workflow.nodes; // array
  const edges = workflow.connections; // array

  // array of arraylist: `source -> [targets]`
  let map = new Map<string, string[]>();

  // to track parent node for getting input from them: `target -> [sources]`
  const incomingMap = new Map<string, string[]>();

  // create map and incomingMap
  for (let i = 0; i < nodes.length; i++) {
    map.set(nodes[i].id, []);
    incomingMap.set(nodes[i].id, []);

    for (let j = 0; j < edges.length; j++) {
      if (nodes[i].id === edges[j].source) {
        map.get(nodes[i].id)!.push(edges[j].target);
      }

      if (nodes[i].id === edges[j].target) {
        incomingMap.get(nodes[i].id)!.push(edges[j].source);
      }
    }
  }

  console.log("maps created", map, incomingMap);

  // EXECUTE THE WORKFLOW

  // starting node or trigger
  const node = nodes.find((n: any) => n.id === nodeId);

  // stores output of each node
  const output = new Map<string, any>();
  const executed = new Set<string>(); // visited (or executed nodes)

  // add at the end (push), remove from front (shift)
  const queue = [node.id];

  while (queue.length > 0) {
    const currId = queue.shift();
    if (executed.has(currId)) continue; // already executed

    // execute this node only if all the parent nodes are executed
    const parentNode = incomingMap.get(currId) ?? [];
    const allExecuted = parentNode.every((pId: any) => output.has(pId));

    // push back, if all parent are not executed
    if (!allExecuted) {
      queue.push(currId);
      continue;
    }

    const currNode = nodes.find((n: any) => n.id === currId);
    if (!currNode) {
      console.log("node not found");
      continue;
    }

    // console.log(currNode);
    const type: string = currNode.type;

    switch (type) {
      // submitted form data will be the output in this case
      case "google_form":
        output.set(currId, data);
        result = data;
        break;

      case "ai_agent":
        try {
          const agentOuput = await aiAgentExecutor({
            node: currNode,
            incomingMap,
            output,
          });
          output.set(currId, agentOuput);
          result = agentOuput;
        } catch (error) {
          console.error("error executing ai_agent node", error);
        }
        break;

      case "send_telegram_message":
        // implement sendTelegramMessage function
        try {
          const telegramOutput = await telegramMessage({
            incomingMap,
            output,
            node:currNode,
          });
          output.set(currId, telegramOutput);
          result = telegramOutput;
        } catch (error) {
          console.log("error sending telegram message.", error);
        }
        break;

      default:
        console.log("wrong node type");
        // stop the execution here
        break;
    }
    
    // add this node the executed set
    executed.add(currId);

    // add neighs in the queue
    const neighs = map.get(currId) ?? [];
    for (let i = 0; i < neighs.length; i++) {
      queue.push(neighs[i]);
    }
  }

  // just for debugging
  console.log("final result: ", result);
  console.log("all node output: ", output);
};
