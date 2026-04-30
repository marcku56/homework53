import type {MouseEventHandler} from "react";

interface Props {
    text: string;
    onRemoveClick: MouseEventHandler;
}

const Task = (props: Props) => {
    const {text, onRemoveClick} = props;
    return (
        <div className="task">
            <span>{text}</span>
            <button className="delBtn" onClick={onRemoveClick}>Delete</button>
        </div>
    )
}

export default Task;