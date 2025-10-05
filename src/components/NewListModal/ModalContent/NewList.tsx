import React, { type FormEvent, type SetStateAction } from "react";
import { IoMdClose } from "react-icons/io";
import { PuffLoader } from "react-spinners";
interface fields {
  title: string;
  description: string;
}
interface newListProps {
  onClose: () => void;
  setter: React.Dispatch<SetStateAction<fields>>;
  getter: fields;
  loading: boolean;
  handleSubmit: (e: FormEvent) => void;
}
const NewList = ({
  onClose,
  setter,
  getter,
  handleSubmit,
  loading,
}: newListProps) => {
  return (
    <div className="px-3 w-100 py-3 bg-[#1A1A1A] rounded-xl border border-gray-500 gap-3 flex flex-col">
      <div className="w-full flex justify-between">
        <div>Create new list</div>
        <div className="cursor-pointer">
          <IoMdClose onClick={onClose} />
        </div>
      </div>
      <form className="gap-3 flex flex-col" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            required={true}
            value={getter.title}
            onChange={(e) =>
              setter((prev) => ({ ...prev, title: e.target.value }))
            }
            placeholder="List title"
            className="focus:ring-0  focus:outline-none border border-gray-500 rounded px-2 py-1"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            required={true}
            placeholder="Description"
            value={getter.description}
            onChange={(e) =>
              setter((prev) => ({ ...prev, description: e.target.value }))
            }
            rows={4}
            className="focus:ring-0  focus:outline-none border border-gray-500 rounded px-2 py-1"
          />
        </div>
        <button
          disabled={loading}
          type="submit"
          className={`w-full py-1 flex ${
            loading === true ? "bg-gray-600" : "bg-[blue]"
          }  items-center justify-center rounded`}
        >
          {loading ? <PuffLoader size={17} /> : "Create List"}
        </button>
      </form>
    </div>
  );
};

export default NewList;
