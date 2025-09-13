import ComponentC from "../ComponentC";
import Split from "react-split";
import ComponentA from "../ComponentA";
import ComponentB from "../ComponentB";
import { useEffect } from "react";

const Preview = ({ getter }) => {
  useEffect(() => {
    console.log(getter.Template);
  }, [getter]);
  return (
    <div className="h-screen w-screen  p-2 overflow-y-hidden bg-[black]">
      {/* <NavBar /> */}
      <Split
        direction="vertical"
        sizes={[70, 30]}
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
          className="flex h-full rounded-3xl"
        >
          <ComponentA data={getter.description} />
          <ComponentB preview={true} data={getter.Templates} />
        </Split>

        {/* BOTTOM panel */}
        <ComponentC testCase={getter.publicTestCase} />
      </Split>
    </div>
  );
};

export default Preview;
