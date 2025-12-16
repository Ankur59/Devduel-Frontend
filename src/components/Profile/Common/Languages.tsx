interface languages {
  name: string;
}
interface languageProps {
  languages: languages[];
  data: number;
}
const Languages = ({ languages, data }: languageProps) => {
  return (
    <div className="gap-2 p-2 flex flex-col">
      <div className=" flex justify-between">
        <div>Languages</div>
        <div>{data} Problem Solved</div>
      </div>
      <div className="flex gap-2 flex-wrap">
        {languages.map((item, idx) => (
          <div
            key={idx}
            className="px-2.5 py-[1px] max-w-fit rounded-2xl bg-[var(--nest-card)] border border-[var(--border-dark)] flex items-center justify-center"
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Languages;
