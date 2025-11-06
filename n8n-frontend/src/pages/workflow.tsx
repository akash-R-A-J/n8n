// import { useCallback, useEffect, useState } from "react";
// import {
//   ReactFlow,
//   addEdge,
//   Background,
//   BackgroundVariant,
//   useReactFlow,
//   useNodesState,
//   useEdgesState,
//   type Node,
//   type Edge,
//   type FitViewOptions,
//   type OnConnect,
//   type OnNodesChange,
//   type OnEdgesChange,
//   type OnNodeDrag,
// } from "@xyflow/react";
// import "@xyflow/react/dist/style.css";
// import { Sidebar } from "../components/sidebar";
// import customNodes from "../components/customNodes";
// import { GoogleForm } from "../components/googleForm";

// const nodeTypes = {
//   customNode: customNodes,
// };

// // TODO: add title of the workflow
// export const FlowCanvas = () => {
//   const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]); // send nodes from here to the backend
//   const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]); // send edges from here to the backend
//   const { screenToFlowPosition } = useReactFlow();

//   // form states
//   const [openForm, setOpenForm] = useState(false);
//   const [formData, setFormData] = useState({}); // send form data from here to the backend
//   const [pendingPosition, setPendingPosition] = useState(null);

//   useEffect(() => {}, [nodes, edges]);

//   // just for debugging
//   useEffect(() => {
//     console.log("nodes: ", nodes);
//     console.log("edges: ", edges);
//     console.log("formData: ", formData);
//   }, [nodes, edges, formData]);

//   // this effect runs after form submission
//   useEffect(() => {
//     if (pendingPosition && Object.keys(formData).length > 0) {
//       setNodes((prev) => [
//         ...prev,
//         {
//           id: Math.random().toString(),
//           position: pendingPosition,
//           data: {
//             type: "form",
//             label: "on form submission",
//             ...formData,
//             setNodes,
//           },
//           type: "customNode",
//         },
//       ]);
//       setFormData({});
//       setPendingPosition(null);
//     }
//   }, [formData, pendingPosition, setNodes]);

//   // dnd handlers
//   const onConnect = useCallback(
//     (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
//     []
//   );

//   const handleDragOver = (event) => {
//     event.preventDefault();
//   };

//   const handleDrop = (event) => {
//     event.preventDefault();
//     const data = event.dataTransfer.getData("application/json");
//     const parsedData = JSON.parse(data);
//     console.log("parsed Data: ", parsedData);

//     // for form nodes
//     if (parsedData.type === "form") {
//       setOpenForm(true);
//       const { clientX, clientY } =
//         "changedTouches" in event ? event.changedTouches[0] : event;
//       setPendingPosition(screenToFlowPosition({ x: clientX, y: clientY }));
//       return;
//     }

//     // non-form nodes get added immediately
//     const { clientX, clientY } =
//       "changedTouches" in event ? event.changedTouches[0] : event;
//     const position = screenToFlowPosition({ x: clientX, y: clientY });

//     setNodes((prev) => [
//       ...prev,
//       {
//         id: Math.random().toString(), // can be uuid
//         position,
//         data: { ...parsedData, setNodes },
//         type: "customNode",
//       },
//     ]);
//   };

//   return (
//     <div className="h-screen bg-white m-0">
//       {/* header */}
//       <div className="h-1/10 bg-gray-500 flex items-center font-bold text-3xl pl-2">
//         <p className="text-gray-200 bg-gray-900 px-15 py-3 rounded-md">
//           NeightN
//         </p>
//       </div>
//       <div className="flex justify-center">
//         {/* sidebar */}
//         <div className="w-1/6 bg-gray-600">
//           <Sidebar type={"ai_agent"} label={"AI agent"} />
//           <Sidebar type={"form"} label={"On form submission"} />
//           <Sidebar type={"telegram"} label={"Send text on TG"} />
//           <Sidebar type={"whatsapp"} label={"Send text on Whatsapp"} />
//         </div>

//         {/* canvas */}
//         <div
//           className="items-center flex droptarget"
//           style={{ width: "85vw", height: "90vh" }}
//         >
//           {openForm && (
//             <GoogleForm setOpenForm={setOpenForm} setFormData={setFormData} />
//           )}

//           <ReactFlow
//             nodes={nodes}
//             edges={edges}
//             nodeTypes={nodeTypes}
//             fitView
//             // onNodesChange={onNodesChange} // optional, using dragStop below
//             onEdgesChange={onEdgesChange}
//             onConnect={onConnect}
//             onDragOver={handleDragOver}
//             onDrop={handleDrop}
//             onNodeDragStop={(event, node) => {
//               setNodes((nds) =>
//                 nds.map((n) =>
//                   n.id === node.id ? { ...n, position: node.position } : n
//                 )
//               );
//             }}
//           >
//             <Background
//               id="1"
//               gap={10}
//               color="#374151"
//               variant={BackgroundVariant.Dots}
//             />
//           </ReactFlow>
//         </div>
//       </div>
//     </div>
//   );
// };
