import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Signin } from "./pages/signin";
import { Signup } from "./pages/signup";
import { Dashboard } from "./pages/dashboard";
import { FormPage } from "./pages/formPage";
// import { TestFormPage } from "./utils/testFormPage";
// import { TestFormPage } from "./utils/testFormPage";
// import { GoogleForm } from "./credentialForms/googleForm";
// import { AIAgentCredForm } from "./credentialForms/aiAgentCred";
// import { TelegramCredForm } from "./credentialForms/telegramCred";
// import { AddCredentialPage } from "./pages/addCredentialPage";

// create a basic workflow first and execute it completely
// On form submission [trigger]
// -> AI Agent will modify the data from the form [action]
// -> an email message will be sent to the user [action]
function App() {
  return (
    // <div className="flex justify-center mt-10">
    //   <div className=" flex m-3 mt-10 gap-5">
    //     {/* <GoogleForm /> */}
    //     {/* <AIAgentCredForm />
    //     <TelegramCredForm />
    //     <AddCredentialPage /> */}
    //     <CredentialSelect />
    //   </div>
    // </div>
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route
        path="/dashboard/workflows"
        element={<Dashboard page="workflows" />}
      />
      <Route
        path="/dashboard/credential"
        element={<Dashboard page="credentials" />}
      />
      <Route path="/dashboard/canvas" element={<Dashboard page="canvas" />} />

      {/* for form submission -> form/userId/workflow_title/nodeId */}
      <Route path="/form/:userId/:title/:nodeId" element={<FormPage />} />
    </Routes>
  );
}

export default App;
