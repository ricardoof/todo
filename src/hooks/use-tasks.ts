import React from "react";
import { delay } from "../helpers/utils";
import { TASKS_KEY, type Task, TaskState } from "../models/task";
import useLocalStorage from "./use-local-storage";

export default function useTasks() {
	const [tasksData] = useLocalStorage<Task[]>(TASKS_KEY, []);
	const [tasks, setTasks] = React.useState<Task[]>([]);
	const [isLoadingTasks, setIsLoadingTasks] = React.useState(true);

	React.useEffect(() => {
		let cancelled = false;

		async function fetchTasks() {
			if (isLoadingTasks) {
				console.time('Carregando tarefas...')
				await delay(2000);
				if (cancelled) return;
				setIsLoadingTasks(false);
				console.timeEnd('Carregando tarefas...')
			}

			setTasks(tasksData);
		}

		fetchTasks();

		return () => {
			cancelled = true;
		};
	}, [tasksData, isLoadingTasks]);

	return {
		tasks,
		isLoadingTasks,
		createdTasksCount: tasks.filter((task) => task.state === TaskState.Created)
			.length,
		concludedTasksCount: tasks.filter((task) => task.concluded).length,
	};
}
