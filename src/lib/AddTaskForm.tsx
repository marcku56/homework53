import type {ChangeEventHandler, MouseEventHandler} from "react";

interface Props {
    value: string;
    onTaskChange: ChangeEventHandler<HTMLInputElement>;
    onAddClick: MouseEventHandler;
}

const AddTaskForm = (props: Props) => {
    const {value, onTaskChange, onAddClick} = props;
    return (
        <div className="addTaskForm">
            <input
            type="text"
            value={value}
            onChange={onTaskChange}
            className="taskInput"
            />
            <button onClick={onAddClick} className="taskBtn">Add Task</button>
        </div>
    );
};

export default AddTaskForm;