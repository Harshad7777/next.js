//you can access the backend here a single location
"use server"
import fs from "fs/promises";
export const submitAction = async (e) => {  

   
    console.log(e.get("name"));
    console.log(e.get("add"));
    const a = await fs.writeFile(
      "harshad.txt",
      `Name is ${e.get("name")} and Address is ${e.get("add")} `,
    );
    console.log(a);
  }