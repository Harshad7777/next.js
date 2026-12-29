"use client";
import { submitAction } from "@/actions/from";
import { useRef } from "react";

export default function Home() {
  const ref = useRef(null);

  return (
    <div className="w-2/3 mx-auto my-12">
      <form
        ref={ref}
        action={async (formData) => {
          await submitAction(formData);
          ref.current?.reset();
        }}
        className="space-y-4"
      >
        <div>
          <label htmlFor="name">Name</label>
          <input
            name="name"
            id="name"
            className="mx-4 rounded border border-gray-500 px-2 py-1 text-black dark:text-white"
            type="text"
          />
        </div>
        <div>
          <label htmlFor="add">Address</label>
          <input
            name="add"
            id="add"
            className="mx-4 rounded border border-gray-500 px-2 py-1 text-black dark:text-white"
            type="text"
          />
        </div>
        <div>
          <button
            type="submit"
            className="rounded border border-gray-500 px-4 py-1 cursor-pointer"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
