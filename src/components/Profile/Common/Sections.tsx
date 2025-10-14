import { useState, type ReactNode } from "react";
import { RxActivityLog } from "react-icons/rx";
import { FaClipboardList } from "react-icons/fa";
import { AiOutlineSolution } from "react-icons/ai";

interface NavButtonProps {
  label: string;
  icon?: ReactNode;
  isActive: boolean;
  onClick: () => void;
}
// Reusable button component to avoid repetition
const NavButton = ({ label, icon, isActive, onClick }: NavButtonProps) => (
  <button
    className={`
      flex items-center gap-2
      px-4 py-2 rounded-md
      font-medium text-gray-400 hover:text-white
      transition-colors duration-200
      ${isActive ? "bg-[#3D3D3D] text-white" : "bg-[#282828]"}
    `}
    onClick={onClick}
  >
    <i className="">{icon}</i> {/* Placeholder for an icon */}
    {label}
  </button>
);

// Components for conditional rendering
const RecentACContent = () => (
  <div className="flex flex-col items-center justify-center p-8 text-center text-gray-500">
    <div className="text-xl font-bold">Recent AC Content</div>
    <p>This is the content for the "Recent AC" view.</p>
  </div>
);

const ListContent = () => (
  <div className="flex flex-col items-center justify-center p-8 text-center text-gray-500">
    <div className="text-6xl font-black mb-4 tracking-widest text-gray-700">
      Nuw
    </div>
    <p className="text-xl">No Public lists</p>
    <button className="mt-6 px-6 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors">
      View all lists
    </button>
  </div>
);

const SolutionsContent = () => (
  <div className="flex flex-col items-center justify-center p-8 text-center text-gray-500">
    <div className="text-xl font-bold">Solutions Content</div>
    <p>Explore different solutions here.</p>
  </div>
);

const DiscussContent = () => (
  <div className="flex flex-col items-center justify-center p-8 text-center text-gray-500">
    <div className="text-xl font-bold">Discuss Content</div>
    <p>Join the discussion and connect with others.</p>
  </div>
);

// Main component
const Section = ({activeView, setActiveView}) => {
  // const [activeView, setActiveView] = useState("List");

  const renderContent = () => {
    switch (activeView) {
      case "Recent AC":
        return <RecentACContent />;
      case "List":
        return <ListContent />;
      case "Solutions":
        return <SolutionsContent />;
      case "Discuss":
        return <DiscussContent />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#282828] rounded-2xl text-white flex flex-col">
      <header className="flex items-center justify-between p-4 bg-[#282828] border-b border-gray-700 rounded-t-2xl">
        <nav className="flex items-center space-x-2">
          <NavButton
            icon=<RxActivityLog color="red" />
            label="Recent AC"
            isActive={activeView === "Recent AC"}
            onClick={() => setActiveView("Recent AC")}
          />
          <NavButton
            icon=<FaClipboardList color="blue" />
            label="List"
            isActive={activeView === "List"}
            onClick={() => setActiveView("List")}
          />
          <NavButton
            icon=<AiOutlineSolution color="green" />
            label="Solutions"
            isActive={activeView === "Solutions"}
            onClick={() => setActiveView("Solutions")}
          />
          {/* <NavButton
            label="Discuss"
            isActive={activeView === "Discuss"}
            onClick={() => setActiveView("Discuss")}
          /> */}
        </nav>
      </header>

      <main className="flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
    </div>
  );
};

export default Section;
