import React, { useState } from "react";
import ReciptModel from "../components/ReciptModel";

export default function RecipetPage() {
  const [openReciptModel, setOpenReciptModel] = useState(false);
  return (
    <div>
      <div>
        <button
          onClick={() => setOpenReciptModel(!openReciptModel)}
          className="bg-slate-900 text-white p-3 rounded-md cursor-pointer"
        >
          Add New
        </button>

        {openReciptModel && <ReciptModel />}
      </div>
    </div>
  );
}
