import { StateChange } from "./renderer/RenderStateChange.js";
import { RenderBatch, type RenderFn } from "./RenderBatch.js";
import { TaskQueue, type TaskOp } from "./TaskQueue.js";
import type { CoreRootElement } from "./CoreRootElement.js";

/**
 * Render requests shift the phase into `PreTick`.  Executing a task can
 * also request a render, shifting the phase into `PreRenderTick`...otherwise the
 * phase stays idle.
 * */

enum Phase {
    Idle,
    PreTick,
    Debounce,
}

export class Scheduler {
    private readonly root: CoreRootElement;
    private readonly taskQ: TaskQueue;
    private readonly render: RenderBatch;
    private phase: Phase;

    constructor(root: CoreRootElement, render: RenderFn) {
        this.root = root;
        this.render = new RenderBatch(render);
        this.taskQ = new TaskQueue();
        this.phase = Phase.Idle;
    }

    public scheduleRender(change: StateChange = StateChange.None) {
        this.render.requestRender(change);
        if (this.phase !== Phase.Idle) return;
        this.nextTick();
    }

    public createTask(task: TaskOp[]) {
        const taskId = this.taskQ.createTask(task);
        if (this.phase === Phase.Idle) {
            this.nextTick(true);
        }
        return taskId;
    }

    public cancelTask(taskId: number) {
        return this.taskQ.cancelTask(taskId);
    }

    private debounce() {
        this.phase = Phase.Debounce;
        setTimeout(() => {
            this.phase = Phase.Idle;
            this.nextTick(true);
        }, this.root.runtime.debounceMs);
    }

    private nextTick(performTaskOp?: boolean) {
        this.phase = Phase.PreTick;
        setImmediate(() => {
            if (performTaskOp && this.taskQ.hasTasks) {
                this.taskQ.performNextTaskOp();
            }

            if (!this.render.needsRender) {
                this.phase = Phase.Idle;
                if (this.taskQ.hasTasks) {
                    this.nextTick(true);
                }
                return;
            }

            this.debounce();
            this.render.performRender();
        });
    }
}
