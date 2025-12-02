import React, { useEffect, useState, useMemo, useCallback } from "react";
import clsx from "clsx";
import styles from "./style.module.scss";

const TaskList = React.memo(({ title, tasks, toggleCompleted }) => {
    return (
        <div className={styles.section}>
            <h2 className={styles.subtitle}>{title}</h2>
            <ul className={styles.list}>
                {tasks.length > 0 ? (
                    tasks.map((task) => (
                        <li
                            key={task.id}
                            className={clsx(styles.item, {
                                [styles.completed]: task.completed,
                            })}
                        >
                            <label className={styles.row}>
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleCompleted(task.id)}
                                    className={styles.checkbox}
                                />
                                <span className={styles.text}>{task.title}</span>
                            </label>
                            <span
                                className={clsx(styles.badge, {
                                    [styles.done]: task.completed,
                                })}
                            >
                                {task.completed ? "Выполнено" : "Ожидает"}
                            </span>
                        </li>
                    ))
                ) : (
                    <p className={styles.info}>Нет задач</p>
                )}
            </ul>
        </div>
    );
});

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [status, setStatus] = useState("idle");

    useEffect(() => {
        const fetchTasks = async () => {
            setStatus("loading");
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/todos");
                const data = await response.json();
                setTasks(data.slice(0, 10));
                setStatus("idle");
            } catch (error) {
                console.error(error);
                setStatus("error");
            }
        };
        fetchTasks();
    }, []);

    const toggleCompleted = useCallback((id) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    }, []);

    const { completedTasks, pendingTasks } = useMemo(() => {
        const completedTasks = tasks.filter((t) => t.completed);
        const pendingTasks = tasks.filter((t) => !t.completed);
        return { completedTasks, pendingTasks };
    }, [tasks]);

    if (status === "loading") return <p className={styles.info}>Загрузка...</p>;
    if (status === "error") return <p className={styles.error}>Ошибка загрузки!</p>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Список задач</h1>
            <TaskList title="Ожидают выполнения" tasks={pendingTasks} toggleCompleted={toggleCompleted} />
            <TaskList title="Выполненные задачи" tasks={completedTasks} toggleCompleted={toggleCompleted} />
        </div>
    );
};

export default Tasks;