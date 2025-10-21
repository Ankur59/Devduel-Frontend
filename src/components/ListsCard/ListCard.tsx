import React from "react";
import { Lock, Globe } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ListItem {
  _id: string;
  title: string;
  visibility: string;
}

interface MyListsProps {
  items: ListItem[];
}

const MyLists: React.FC<MyListsProps> = ({ items }) => {
  const navigate = useNavigate();
  return (
    <div className=" bg-[#282828] p-4 rounded-lg">
      <h2 className="text-gray-300 font-medium mb-3">My Lists</h2>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between hover:bg-[#1A1A1A] p-3 rounded-lg cursor-pointer transition-colors"
          >
            <div
              className="flex items-center gap-3"
              onClick={() => navigate(`/lists/${item._id}`)}
            >
              <span className="text-xl">📄</span>
              <span className="text-white text-sm font-medium">
                {item.title}
              </span>
            </div>
            <div className="text-gray-400">
              {item.visibility === "private" ? (
                <Lock size={16} />
              ) : (
                <Globe size={16} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyLists;
