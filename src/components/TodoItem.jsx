export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
    return (
        <div className={`item ${todo.done ? "done" : ""}`}>
            <span onClick={() => toggleTodo(todo.id)}>
                {todo.text}
            </span>

            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
    );
}