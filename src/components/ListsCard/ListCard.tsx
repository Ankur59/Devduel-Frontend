import React from "react";
import { Lock, Globe, ClipboardList } from "lucide-react";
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
    <div className=" bg-card p-4 rounded-lg border border-[var(--border-dark)]">
      <h2 className="text-foreground  mb-3">Lists</h2>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex border border-transparent items-center justify-between hover:bg-[var(--nest-card)] hover:border hover:border-[var(--border-dark)] hover:scale-(102) p-3 rounded-lg cursor-pointer transition-colors"
          >
            <div
              className="flex items-center gap-3"
              onClick={() => navigate(`/lists/${item._id}`)}
            >
              <span className="text-xl">
                <ClipboardList color="#FF7A00" />
              </span>
              <span className="text-foreground text-sm ">{item.title}</span>
            </div>
            <div className="text-gray-400">
              {item.visibility === "private" ? (
                <Lock size={16} color="var(--foreground)" />
              ) : (
                <Globe size={16} color="var(--foreground)" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyLists;
