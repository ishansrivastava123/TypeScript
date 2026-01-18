// import { useState } from "react"
// import Box from "./components/Box"

// const AppUseState = () => {
//     const [val, setVal] = useState<string>("");
//   return (
//     <div>
//         <Box 
//             label="Search"
//             value={val}
//             onChange={setVal}
//         />
//     </div>
//   )
// }

// export default AppUseState

// Example 2

import { useState, type FormEvent } from "react"

interface Person {
    name: string,
    age: number
}

const AppUseState = () => {
    const [user, setUser] = useState<Person>();
    // const [user, setUser] = useState<Person>({  // Alternative
    //     name: "",
    //     age: 0 
    // });

    const submitHandler = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(user);
    }

  return (
    <div>
        <form onSubmit={submitHandler}>
            <input 
                type="number" 
                placeholder="Age"
                value={user?.age || 0}
                onChange={(e) => setUser((prev) => ({
                    ...prev!, // Not undefined
                    age: Number(e.target.value)
                }))}
            />

             <input 
                type="text" 
                placeholder="Name"
                value={user?.name || ""}
                onChange={(e) => setUser((prev) => ({
                    ...prev!, // Not undefined
                    name: e.target.value
                }))}
            />

            <button type="submit">Register</button>
        </form>
    </div>
  )
}

export default AppUseState