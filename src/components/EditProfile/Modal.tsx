import React from "react";

const EditModal = ({ isModalOpen }) => {
  return (
    isModalOpen && (
      <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/30 z-50">
        Hiiiii
      </div>
    )
  );
};

export default EditModal;
