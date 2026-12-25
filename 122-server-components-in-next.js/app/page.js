// "use client";
// import {useState, useEffect} from 'react';

// export default function Home() {
//   const [count, setCount] = useState(0)
//   return (
//     <div>
//       I am a component {count}
//       <button onClick={() => setCount(count + 1)}>click me</button>
//     </div>
//   );
// }


//server side rendering


import fs from "fs/promises"
import Navbar from "@/components/Navbar" //using client component in server component

export default function Home() {
  console.log("Hey I am Harshad")
  let a = fs.readFile(".gitignore")
  a.then(e=>{console.log(e.toString())})
  return (
    <div>
      <Navbar />
    I am a component
    </div>
  );
}

