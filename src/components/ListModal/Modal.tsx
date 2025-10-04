import React from "react";
import Modal from "@mui/material/Modal";
import AddTolist from "./ModalContent/AddTolist";

interface ModalCompProps {
  open: boolean;
  handleClose: () => void;
  data: string[];
}

const ModalComp: React.FC<ModalCompProps> = ({ open, handleClose, data }) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      className="flex items-center justify-center"
    >
      <AddTolist onclose={handleClose} data={data} />
    </Modal>
  );
};

export default ModalComp;
