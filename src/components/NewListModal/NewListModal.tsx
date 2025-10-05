import React, { type FormEvent, type SetStateAction } from "react";
import Modal from "@mui/material/Modal";
import NewList from "./ModalContent/NewList";
interface fields {
  title: string;
  description: string;
}
interface ModalCompProps {
  open: boolean;
  handleClose: () => void;
  setter: React.Dispatch<SetStateAction<fields>>;
  getter: fields;
  handleSubmit: (e: FormEvent) => void;
}

const NewModalComp: React.FC<ModalCompProps> = ({
  open,
  handleClose,
  getter,
  setter,
  handleSubmit,
}) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      className="flex items-center justify-center"
    >
      <NewList
        onClose={handleClose}
        getter={getter}
        setter={setter}
        handleSubmit={handleSubmit}
      />
    </Modal>
  );
};

export default NewModalComp;
