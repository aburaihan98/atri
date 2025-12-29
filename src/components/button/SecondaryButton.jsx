import React from "react";

export default function SecondaryButton({ title }) {
  return (
    <button
      className="py-3 px-5 rounded-lg font-medium text-[13px] text-white uppercase"
      style={{
        background:
          "linear-gradient(90deg, rgba(25,50,77,1), rgba(25,50,77,0.6) 70%, rgba(25,50,77,0) 100%)",
      }}
    >
      {title}
    </button>
  );
}
