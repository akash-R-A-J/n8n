import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import { memo } from "react";
import { WhatsappLogo } from "../svgs/whatsapp";
import { TelegramLogo } from "../svgs/telegramLogo";
import { GoogleFormLogo } from "../svgs/googleFormLogo";
import { AIAgentLogo } from "../svgs/aiAgentLogo";
import { ManualTrigger } from "../svgs/manualTrigger";
import { WebhookTrigger } from "../svgs/WebhookTrigger";
import { useSetRecoilState } from "recoil";
import { edgesAtom, nodesAtom } from "../atoms/workflowAtoms";

export interface CustomNodeData {
  label?: string;
  setNodes?: React.Dispatch<React.SetStateAction<Node<CustomNodeData>[]>>;
  [key: string]: any;
}

type RFNode = Node<CustomNodeData>;

const CustomNode = ({ id, type, data }: NodeProps<RFNode>) => {
  console.log(id, type, data);
  const setNode = useSetRecoilState(nodesAtom);
  const setEdge = useSetRecoilState(edgesAtom);

  const handleDelete = () => {
    console.log("deleting node: ", id, type, data);

    // Get the node first (using current state snapshot)
    let deleteNode: Node | undefined;
    setNode((nds: Node[]) => {
      deleteNode = nds.find((node) => node.id === id);
      return nds.filter((node) => node.id !== id);
    });

    if (deleteNode) {
      setEdge((eds) =>
        eds.filter(
          (ed) => ed.source !== deleteNode!.id && ed.target !== deleteNode!.id
        )
      );
    }
  };

  return (
    <div className="border-2 border-gray-400 rounded-md p-2 min-h-10 min-w-15 relative group flex justify-center items-center">
      <div className="w-6 h-auto flex items-center justify-center">
        {type === "whatsapp" && <WhatsappLogo />}
        {type === "send_telegram_message" && <TelegramLogo />}
        {type === "google_form" && <GoogleFormLogo />}
        {type === "ai_agent" && <AIAgentLogo />}
        {type === "manual" && <ManualTrigger />}
        {type === "webhook" && <WebhookTrigger />}
        {/* <div>{id} : {type}</div> add email too */}
      </div>

      <button
        onClick={handleDelete}
        className="absolute text-white overflow-hidden -top-2 -right-2 hidden group-hover:flex items-center justify-center w-3 h-3 bg-black text-white rounded-full shadow-md hover:bg-gray-500 cursor-pointer"
      >
        X
      </button>

      <Handle
        type="target"
        position={Position.Left}
        className="!bg-gray-400 !h-2 !w-3 !rounded"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-gray-400 !h-2 !w-3 !rounded"
      />
    </div>
  );
};

export default memo(CustomNode);
