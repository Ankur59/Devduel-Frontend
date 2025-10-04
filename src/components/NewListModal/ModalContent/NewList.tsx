import "react-dropdown/style.css";
import Dropdown from "react-dropdown";
import { IoMdClose } from "react-icons/io";
import { useState, type FormEvent } from "react";

// Define the shape of the data that will be submitted
interface NewListFormData {
  name: string;
  description: string;
  initialValue: string; // The selected value from the dropdown
}

interface NewListProps {
  data: string[]; // Options for the dropdown
  onClose: () => void; // Function to close the modal/component
  onSubmit: (formData: NewListFormData) => void; // Function to handle form submission
}

const NewList = ({ data, onClose, onSubmit }: NewListProps) => {
  const [listName, setListName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedValue, setSelectedValue] = useState(
    data.length > 0 ? data[0] : ""
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!listName.trim()) {
      alert("Please enter a list name.");
      return;
    }

    const formData: NewListFormData = {
      name: listName,
      description: description,
      initialValue: selectedValue,
    };

    onSubmit(formData);
    // Optionally, reset the form after submission
    setListName("");
    setDescription("");
    setSelectedValue(data.length > 0 ? data[0] : "");
  };

  const dropdownOptions = data.length > 0 ? data : ["Select an option"];

  return (
    <div className="px-3 w-100 py-3 bg-[#1A1A1A] rounded-xl border border-gray-500 gap-3 flex flex-col text-white">
      {/* Close Button */}
      <div className="w-full flex justify-end">
        <div className="cursor-pointer" onClick={onClose}>
          <IoMdClose size={24} />
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* List Name Input */}
        <div>
          <label htmlFor="list-name" className="text-sm block mb-1">
            List Name
          </label>
          <input
            id="list-name"
            type="text"
            value={listName}
            onChange={(e) => setListName(e.target.value)}
            placeholder="e.g., Shopping List"
            className="w-full p-2 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none focus:border-blue-500 text-white"
            required
          />
        </div>

        {/* Description Textarea */}
        <div>
          <label htmlFor="list-description" className="text-sm block mb-1">
            Description (Optional)
          </label>
          <textarea
            id="list-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="A brief description of the list's purpose"
            rows={2}
            className="w-full p-2 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none focus:border-blue-500 text-white resize-none"
          />
        </div>

        {/* Dropdown for Initial Value Selection */}
        <div>
          <label className="text-sm block mb-1">Initial Value</label>
          <Dropdown
            options={dropdownOptions}
            onChange={(option) => setSelectedValue(option.value)}
            value={selectedValue || dropdownOptions[0]} // Use selectedValue or the first option
            placeholder="Select an option"
            // The react-dropdown component uses a default theme; custom styling might be needed to perfectly match the dark theme
            className="react-dropdown-override" // Add a class for potential custom styling
          />
        </div>

        {/* Submission Button */}
        <div className="w-full flex justify-end mt-2">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-2 rounded-xl transition-colors duration-200 disabled:bg-gray-500"
            disabled={!listName.trim()}
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewList;
