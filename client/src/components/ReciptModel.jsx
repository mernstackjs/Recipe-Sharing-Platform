import React, { useState } from "react";

export default function ReciptModel() {
  const [addInstructions, setAddInstructions] = useState(false);
  const [instructions, setInstructions] = useState([]);
  const [newInstruction, setNewInstruction] = useState("");

  const handleRecipt = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const title = formData.get("title");
    const desc = formData.get("desc");
    const image_url = formData.get("image_url");
    if (!title || !desc || !image_url) return alert("Fill all fields");
    const recipeData = {
      title,
      desc,
      image_url,
      instructions,
    };
    console.log(recipeData);
    e.target.reset();
    setInstructions([]);
    setAddInstructions(false);
  };

  const handleAddInstruction = (e) => {
    e.preventDefault();
    if (newInstruction.trim() !== "") {
      setInstructions([...instructions, newInstruction]);
      setNewInstruction("");
    }
  };

  return (
    <div className="border m-auto max-w-lg p-3 my-5 rounded-md">
      ReciptModel
      <form onSubmit={handleRecipt}>
        <input
          className="w-full p-2 rounded-md border"
          name="title"
          type="text"
          placeholder="title"
        />
        <input
          className="w-full p-2 rounded-md border my-2"
          name="desc"
          type="text"
          placeholder="desc"
        />
        <input
          className="w-full p-2 rounded-md border"
          name="image_url"
          type="text"
          placeholder="image_url"
        />
        <div className="flex space-x-2 mt-2">
          <input
            id="ins"
            type="checkbox"
            checked={addInstructions}
            onChange={(e) => setAddInstructions(e.target.checked)}
          />
          <label htmlFor="ins">Do you want to add instructions</label>
        </div>

        {instructions?.map((ins, idx) => (
          <div key={idx}>
            {idx + 1}. {ins}
          </div>
        ))}

        {addInstructions && (
          <div className="my-2 flex space-x-1">
            <input
              className="border p-2 flex-1"
              placeholder="add instruction"
              value={newInstruction}
              onChange={(e) => setNewInstruction(e.target.value)}
            />
            <button
              className="bg-blue-900 text-white p-2"
              onClick={handleAddInstruction}
            >
              Add
            </button>
          </div>
        )}
        <button className="bg-blue-950 mt-2 text-white p-2 rounded-md">
          Add Recipt
        </button>
      </form>
    </div>
  );
}
