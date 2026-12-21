export type TaskOp = () => unknown;

export class TaskQueue {
    private tasks: Map<number, TaskOp[]>;
    private nextId: number;
    private q: number[];

    constructor() {
        this.tasks = new Map();
        this.nextId = 0;
        this.q = [];
    }

    public createTask(task: TaskOp[]): number {
        const id = ++this.nextId;
        this.tasks.set(id, task);
        this.q.push(id);
        return id;
    }

    public cancelTask(id: number) {
        this.tasks.delete(id);
    }

    /**
     * Performs the next operation in the current task and returns the task id.
     * If there are no tasks left to perform, a taskID `0` is returned.
     * */
    public performNextTaskOp() {
        while (this.q.length) {
            const taskId = this.q[0]!;

            const ops = this.tasks.get(taskId);
            const nextOp = ops?.shift();

            if (!nextOp || !ops?.length) {
                this.tasks.delete(taskId);
                this.q.shift();
            }

            if (nextOp) {
                nextOp();
                return taskId;
            }
        }

        return 0;
    }

    public get hasTasks() {
        return this.tasks.size;
    }
}
