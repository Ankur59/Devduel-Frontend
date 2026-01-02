import { useState } from "react";
import Chips from "../Chips";
import topics from "../../data/Topics";
import Company from "../../data/Company";

import Collapsible from "react-collapsible";
import type { commonPropsWithKey } from "./Basic";

const Tags = ({ setData, setter, setKey }: commonPropsWithKey) => {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [topicsOpen, setTopicsOpen] = useState(true);
  const [companyIsOpen, setCompanyIsOpen] = useState(true);

  const handleSubmit = () => {
    setData((prev) => ({
      ...prev,
      companyTags: [...selectedCompanies],
      topics: [...selectedTopics],
    }));
    setter("Preview");
    setKey(7);
  };
  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <div className="flex flex-col gap-6 w-[700px] border border-[#373737] rounded-2xl px-6 py-8 bg-[#282828] text-white">
        <Collapsible
          open={false}
          trigger={
            <div className="flex items-center justify-between bg-[#d1d5db5a] px-2 py-1 rounded font-bold cursor-pointer mb-4">
              <span>Topics</span>

              <span
                className={`transform transition-transform duration-300 ${
                  topicsOpen ? "rotate-90" : "rotate-0"
                }`}
              >
                ▶
              </span>
            </div>
          }
          onOpen={() => setTopicsOpen(true)}
          onClose={() => setTopicsOpen(false)}
          contentInnerClassName="gap-2 flex flex-wrap"
        >
          {topics.map((item, idx) => (
            <Chips
              key={idx}
              data={item}
              getter={selectedTopics}
              setter={setSelectedTopics}
            />
          ))}
        </Collapsible>

        {/* Companies Section */}
        <Collapsible
          trigger={
            <div className="flex items-center justify-between bg-[#d1d5db5a] px-2 py-1 rounded font-bold cursor-pointer mb-4">
              <span>Companies</span>
              <span
                className={`transform transition-transform duration-300 ${
                  companyIsOpen ? "rotate-90" : "rotate-0"
                }`}
              >
                ▶
              </span>
            </div>
          }
          onOpen={() => setCompanyIsOpen(true)}
          onClose={() => setCompanyIsOpen(false)}
        >
          <div className="gap-2 flex flex-wrap">
            {Company.map((item, idx) => (
              <Chips
                key={idx}
                data={item}
                getter={selectedCompanies}
                setter={setSelectedCompanies}
              />
            ))}
          </div>
        </Collapsible>
        <button
          onClick={() => handleSubmit()}
          className="bg-green-600 py-2 rounded-md font-semibold transition"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Tags;
