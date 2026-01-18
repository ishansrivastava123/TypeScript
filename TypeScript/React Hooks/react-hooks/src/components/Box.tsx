// type PropsType = {
//   heading: string;
//   count: number;
//   func: () => void;
// }

// const Box = ({ heading, count, func }: PropsType) => {
//   func();
// // const Box = ({ heading }: { heading: string }) => { // Alternative Syntax
//   return (
//     <div>
//       <h1>{heading}</h1>
//       <p>{count}</p>
//     </div>
//   )
// }

// export default Box

import type { Dispatch, SetStateAction } from "react";

type InputType = string | number;

const Box = <T extends InputType>({
    label,
    value,
    onChange
}: {
    label: string;
    value: T;
    onChange: Dispatch<SetStateAction<T>>;
}) => {
  return (
    <form>
        <label>{label}</label>
        <input type="text" value={value} onChange={(e) => onChange(e.target.value as T)} />
        <button type="submit">Submit</button>
    </form>
  )
}

export default Box