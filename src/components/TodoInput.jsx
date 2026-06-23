import { useState } from "react";

export default function TodoInput({ addTodo }) {
    const [value, setValue] = useState("");

    const handleAdd = () => {
        if (!value.trim()) return;
        addTodo(value);
        setValue("");
    };

    return (
        <div className="input-box">
            <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Enter a task..."
            />
            <button onClick={handleAdd}>Add</button>
        </div>
    );
}