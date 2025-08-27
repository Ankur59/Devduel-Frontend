import Split from "react-split";
import ComponentA from "../components/ComponentA";
import ComponentB from "../components/ComponentB";
import ComponentC from "../components/ComponentC"; // bottom one
import NavBar from "../components/NavBar";

export default function SplitLayout() {
  return (
    <div className="h-screen w-screen bg-black p-2">
      <NavBar/> 
      <Split
        direction="vertical"
        sizes={[90, 10]} // 75% top, 25% bottom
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
          sizes={[35, 65]}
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
          <ComponentA />
          <ComponentB />
        </Split>

        {/* BOTTOM panel */}
        <ComponentC />
      </Split>
    </div>
  );
}
