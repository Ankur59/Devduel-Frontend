import { type ReactNode, type SetStateAction } from "react";
import { FiLock } from "react-icons/fi";
import { RxActivityLog } from "react-icons/rx";
import { FaClipboardList } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Globe } from "lucide-react";

interface NavButtonProps {
  label: string;
  icon?: ReactNode;
  isActive: boolean;
  onClick: () => void;
}

interface Question {
  _id: string;
  title: string;
  difficulty: string;
}

interface Submission {
  _id: string;
  isPassed: boolean;
  createdAt: string; // or Date if you parse it
  questionId: Question;
}

interface RecentACProps {
  sectionData: Submission[];
  loading: boolean;
}

interface listData {
  createdAt: string;
  title: string;
  visibility: string;
  problems: string[];
  _id: string;
}

interface listContentProps {
  sectionData: listData[];
  loading: boolean;
}
// Reusable button component to avoid repetition
const NavButton = ({ label, icon, isActive, onClick }: NavButtonProps) => (
  <button
    className={`
      flex items-center gap-2
      px-4 py-2 rounded-md
      font-medium text-foreground
      transition-colors duration-200
      ${
        isActive
          ? "bg-[var(--nest-card)] border border-[var(--border-dark)] scale-85"
          : "bg-[var(--nest-card)] border border-[var(--border-dark)] cursor-pointer"
      }
    `}
    onClick={onClick}
  >
    <i className="">{icon}</i> {/* Placeholder for an icon */}
    {label}
  </button>
);

// Components for conditional rendering
const RecentACContent = ({ sectionData, loading }: RecentACProps) => (
  <div className="flex flex-col w-full p-2 items-center justify-center text-center text-gray-500">
    <div className="w-full flex justify-between bg-[var(--nest-card)] p-2 rounded-lg m-1 text-foreground  font-medium border border-[var(--border-dark)]">
      <p>Question</p>
      <div className="flex justify-between gap-13">
        {/* <p>Visiblity</p> */}

        <p>Status</p>
        <p>Date</p>
      </div>
    </div>
    {!loading
      ? sectionData.map((data, idx) => (
          <div
            className="w-full flex justify-between bg-[var(--nest-card)] p-2 rounded-lg m-1 text-foreground border border-[var(--border-dark)]"
            key={idx}
          >
            <p>{data.questionId?.title}</p>
            <div className="flex justify-between gap-10">
              <p>
                {data.isPassed === true ? (
                  <span className="text-[var(--green)] font-bold">Success</span>
                ) : (
                  data.isPassed === false &&
                  data.isPassed !== undefined && (
                    <span className="text-[var(--yellow)] font-bold">
                      Failed
                    </span>
                  )
                )}
              </p>
              <p>{data.createdAt?.split("T")[0]}</p>
            </div>
          </div>
        ))
      : null}
  </div>
);

const ListContent = ({ sectionData, loading }: listContentProps) => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col w-full p-2 items-center justify-center text-center text-gray-500 cursor-pointer">
      <div className="w-full flex justify-between bg-[var(--nest-card)] p-2 rounded-lg m-1 px-5 text-foreground  font-medium border border-[var(--border-dark)] ">
        <p>Title</p>
        <div className="flex justify-between gap-4">
          <p>Visiblity</p>

          <p>Created At</p>
          <p>Count</p>
        </div>
      </div>
      {!loading
        ? sectionData.map((data, idx) => (
            <div
              className="w-full flex justify-between bg-[var(--nest-card)] text-foreground border border-[var(--border-dark)] p-2 rounded-lg m-1  px-5"
              key={idx}
              onClick={() => navigate(`/lists/${data._id}`)}
            >
              <p>{data.title}</p>
              <div className="flex justify-between gap-10">
                <p>
                  {data.visibility === "private" ? (
                    <FiLock color="var(--red)" />
                  ) : (
                    <Globe color="var(--green)" />
                  )}
                </p>

                <p>{data.createdAt?.split("T")[0]}</p>
                <p>{data.problems?.length}</p>
              </div>
            </div>
          ))
        : null}
    </div>
  );
};

interface sectionProps {
  activeView: string;
  setActiveView: React.Dispatch<SetStateAction<string>>;
  sectionData: listData[] | Submission[];
  loading: boolean;
}

// Main component
const Section = ({
  activeView,
  setActiveView,
  sectionData,
  loading,
}: sectionProps) => {
  // const [activeView, setActiveView] = useState("List");
  console.log(sectionData);
  const renderContent = () => {
    switch (activeView) {
      case "Recent AC":
        return (
          <RecentACContent
            sectionData={sectionData as Submission[]}
            loading={loading}
          />
        );
      case "List":
        return (
          <ListContent
            sectionData={sectionData as listData[]}
            loading={loading}
          />
        );
      default:
        return null;
    }
  };
  return (
    <div className="pb-6 h-fit bg-card rounded-2xl text-white flex flex-col border border-[var(--border-dark)]">
      <header className="flex items-center justify-between p-4 bg-card border-b border-[var(--border-dark)] rounded-t-2xl">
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
        </nav>
      </header>

      <main className="flex-grow flex items-start">{renderContent()}</main>
    </div>
  );
};
export type { listData, Submission };
export default Section;
