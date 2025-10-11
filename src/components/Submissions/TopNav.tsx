const TopNav = () => {
  return (
    <div className="w-full h-fit bg-[#222323] flex gap-3 items-center justify-evenly">
      <div className="flex-[1_1] px-2 py-1">Sl.no</div>
      <div className="flex-[1_1] px-2 py-1">Status</div>
      <div className="flex-[1_1] px-2 py-1">Language</div>
      <div className="flex-[1_1] px-2 py-1">Execution Time</div>
      <div className="flex-[1_1] px-2 py-1">Memory Used</div>
    </div>
  );
}

export default TopNav
