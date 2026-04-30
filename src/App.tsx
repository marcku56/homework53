import './App.css'
import AddTaskForm from "./lib/AddTaskForm.tsx";
import {type ChangeEvent, useState} from "react";
import Task from "./lib/Task.tsx";

interface Task {
  id: number;
  text: string;
}

const App = () => {
  const [task, setTask] = useState<Task[]>([
    {text: "Clean a car", id: 1},
    {text: "buy products", id: 2},
    {text: "fix a computer", id: 3},
  ]);

  const [currentTask, setCurrentTask] = useState('');

  const changeTask = (event: ChangeEvent<HTMLInputElement>) => {
    setCurrentTask(event.target.value);
  };

  const addTask = () => {
    if (currentTask.trim() === '') {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      text: currentTask,
    };

    setTask([...task, newTask]);
    setCurrentTask('');
  };

  const removeTask = (id: number) => {
    const copyTask = task.filter((task) => task.id !== id);
    setTask(copyTask);
  };

  return (
      <div>
        <AddTaskForm
        value={currentTask}
        onTaskChange={changeTask}
        onAddClick={addTask}
        />

        {task.map(task => (
            <Task
            key={task.id}
            text={task.text}
            onRemoveClick={() => removeTask(task.id)}
            />
        ))}
      </div>
  );
};

export default App;