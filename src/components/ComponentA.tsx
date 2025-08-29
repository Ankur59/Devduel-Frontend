export default function ComponentA({ data }) {
  return (
    <div className="h-full w-full flex items-center bg-[#222323]  text-white rounded-3xl px-[1px]  overflow-y-scroll overflow-x-hidden py-[15px]">
      <div
        className="question-description max-w-[800px] w-full"
        dangerouslySetInnerHTML={{ __html: data }}
      />
    </div>
  );
}
