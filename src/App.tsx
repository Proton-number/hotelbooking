import { useState } from "react";
import "./App.css";
import Main from "./components/Main";
import Nav from "./components/Nav";
import Sidebar from "./components/Sidebar";
import { Tabs } from "./components/ui/tabs";
import { Toaster } from "sonner";

function App() {
  const [tab, setTab] = useState("your-stay");
  return (
    <div className="bg-[#fbf6f0] h-screen ">
      <Tabs
        value={tab}
        onValueChange={setTab}
        className="flex flex-col h-full  "
        orientation="vertical"
      >
        <Nav />

        <div className="flex flex-1 overflow-hidden ">
          <Sidebar />
          <main className="flex-1 p-6 overflow-y-auto">
            <Main />
          </main>
        </div>
      </Tabs>
      <Toaster />
    </div>
  );
}

export default App;
