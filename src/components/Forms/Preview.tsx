import React from "react";
import ComponentC from "../ComponentC";
import Split from "react-split";
import ComponentA from "../ComponentA";
import ComponentB from "../ComponentB";

const Preview = ({ data }) => {
  return (
    // <div className="h-full w-full flex items-center justify-center px-5 py-7">
    //   <div className="flex flex-col gap-6 w-[700px] border border-[#373737] rounded-2xl px-6 py-8 bg-[#282828] text-white">
    <div className="h-screen w-screen  p-2 overflow-y-hidden">
      {/* <NavBar /> */}
      <Split
        direction="vertical"
        sizes={[90, 10]}
        minSize={10}
        gutter={(index, direction) => {
          const el = document.createElement("div");
          el.className = `my-gutter ${direction}`;
          return el;
        }}
        gutterSize={8}
        cursor="row-resize"
        className="flex flex-col h-full"
      >
        {/* TOP: horizontal split */}
        <Split
          direction="horizontal"
          sizes={[50, 50]}
          minSize={100}
          gutterSize={8}
          gutter={(index, direction) => {
            const el = document.createElement("div");
            el.className = `my-gutter ${direction}`;
            return el;
          }}
          cursor="col-resize"
          className="flex h-full"
        >
          <ComponentA data={data.description} />
          <ComponentB preview={true} />
        </Split>

        {/* BOTTOM panel */}
        <ComponentC />
      </Split>
    </div>
  );
};

export default Preview;
