export default function Testresult({ result, currentCase, setCurrentCase }) {
  // console.log(JSON.parse(result));
  console.log(typeof(result))
  return (
    <div className="bg-[#262626] text-white p-4 rounded-md">
      {/* {result.map((test, idx) => {
        console.log(test);
        return (
          <button
            key={test.id}
            onClick={() => setCurrentCase(idx)}
            className={`px-3 py-1 rounded ${
              currentCase === idx
                ? "bg-[#444444]"
                : "bg-[#262626] hover:bg-[#444444]"
            }`}
          >
            Case {idx + 1}
          </button>
        );
      })} */}
      <div className="flex gap-2 mb-4"></div>
    </div>
  );
}

// {
//   result.map((test, idx) => {
//     console.log(test);
//     return (
//       <button
//         key={test.id}
//         onClick={() => setCurrentCase(idx)}
//         className={`px-3 py-1 rounded ${
//           currentCase === idx
//             ? "bg-[#444444]"
//             : "bg-[#262626] hover:bg-[#444444]"
//         }`}
//       >
//         Case {idx + 1}
//       </button>
//     );
//   });
// }
