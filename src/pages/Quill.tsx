import React, { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

function MyComponent() {
  const [value, setValue] = useState("");

  return (
    <div className="h-screen flex w-screen items-center justify-center ">
      <div className="h-full flex w-full items-center justify-center ">
        <ReactQuill theme="snow" value={value} onChange={setValue} />
      </div>
    </div>
  );
}
export default MyComponent;
