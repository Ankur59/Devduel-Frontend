// ComponentC.jsx
export default function ComponentC() {
  return (
    <div className="h-full w-full bg-[#222323] text-green-400 font-mono p-4 overflow-auto rounded-3xl">
      <h2 className="text-lg font-bold mb-2">Terminal Panel</h2>
      <pre className="whitespace-pre-wrap">
        {`> npm run dev
> Server started on http://localhost:3000
> Watching for file changes...`}
      </pre>
    </div>
  );
}
