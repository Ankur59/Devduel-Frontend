import { Modal } from "@mui/material";
import React from "react";
import Content from "./Main/Content";

const ScroreModal = ({ handleClose, open, data }) => {
  return (
    <Modal
      onClose={handleClose}
      open={open}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      className="flex items-center justify-center"
      BackdropProps={{
        style: { backgroundColor: "transparent" }, // fully transparent
      }}
    >
      <Content data={data} />
    </Modal>
  );
};

export default ScroreModal;
