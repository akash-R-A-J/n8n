import { useNavigate, type NavigateFunction } from "react-router-dom";

export const DashboardSidebar = () => {
  return (
    <div className="gap-2 bg-gray-500 flex flex-col p-2">
      <SidebarItem label="Workflow" />
      <SidebarItem label="Credential" />
      <SidebarItem label="Logout" />
    </div>
  );
};

export const SidebarItem = ({ label }: { label: string }) => {
  const navigate: NavigateFunction = useNavigate();

  function handleClick() {
    switch (label.toLowerCase()) {
      case "workflow":
        navigate("/dashboard/workflows");
        break;
      case "credential":
        navigate("/dashboard/credential");
        break;
      case "logout":
        localStorage.removeItem("token");
        navigate("/signin");
        break;
    }
  }

  return (
    <button
      onClick={handleClick}
      className="p-2 m-1 bg-gray-700 rounded text-white hover:bg-gray-600"
    >
      {label}
    </button>
  );
};
