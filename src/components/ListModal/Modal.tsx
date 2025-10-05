import React, { type SetStateAction } from "react";
import Modal from "@mui/material/Modal";
import AddTolist from "./ModalContent/AddTolist";

interface ModalCompProps {
  open: boolean;
  handleClose: () => void;
  data: string[];
  setter: React.Dispatch<SetStateAction<string>>;
  handleSubmit: () => void;
  loading: boolean;
}

const ModalComp: React.FC<ModalCompProps> = ({
  open,
  handleClose,
  data,
  setter,
  handleSubmit,
  loading,
}) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      className="flex items-center justify-center"
    >
      <AddTolist
        onclose={handleClose}
        data={data}
        handleSubmit={handleSubmit}
        loading={loading}
        setter={setter}
      />
    </Modal>
  );
};

export default ModalComp;
