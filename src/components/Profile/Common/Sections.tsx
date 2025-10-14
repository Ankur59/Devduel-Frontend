import { useEffect, useState, type ReactNode } from "react";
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
const RecentACContent = ({ sectionData, loading }) => (
  <div className="flex flex-col w-full p-2 items-center justify-center text-center text-gray-500">
    {!loading
      ? sectionData.map((data, idx) => (
          <div
            className="w-full flex justify-between bg-[#3D3D3D] p-2 rounded-lg m-1 text-white"
            key={idx}
          >
            <p>{data.questionId?.title || "ggg"}</p>
            <div className="flex justify-between gap-10">
              <p>{data.isPassed ? "Success" : "Failed"}</p>
              <p>{data.createdAt.split("T")[0]}</p>
            </div>
          </div>
        ))
      : null}
  </div>
);

// Main component
const Section = ({ activeView, setActiveView, sectionData, loading }) => {
  // const [activeView, setActiveView] = useState("List");

  const renderContent = () => {
    switch (activeView) {
      case "Recent AC":
        return <RecentACContent sectionData={sectionData} loading={loading} />;
      // case "List":
      //   return <ListContent />;
      // case "Solutions":
      //   return <SolutionsContent />;
      // case "Discuss":
      //   return <DiscussContent />;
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

      <main className="flex-grow flex items-start">{renderContent()}</main>
    </div>
  );
};

export default Section;
