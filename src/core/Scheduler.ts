import type { ProcessLike } from "../Types.js";
import { StateChange } from "./renderer/RenderStateChange.js";
import type { CoreRootElement } from "./CoreRootElement.js";
import type { Renderer } from "./renderer/Renderer.js";

// Scheduler Loop
// Idle
//      - task queues
//          - if no render is triggered, keep popping off tasks
//      - stdin queues
//          - once tasks are empty, stdin queues can be executed
//          - do we debounce stdin presses? Or pop them off like tasks
//      - render requests
// BeforeNextTickRender
//      - render requests only
// Busy

type RenderFn = Renderer["render"];

const enum P {
    Idle,
    BeforeNextTick,
    Busy,
}

export class Scheduler {
    private readonly root: CoreRootElement;
    private readonly process: ProcessLike;
    private readonly render: RenderFn;
    private bitmask: number;
    private phase: P;
    private pendingBitmask: number;

    constructor(root: CoreRootElement, render: RenderFn) {
        this.root = root;
        this.process = root.runtime.process;
        this.render = render;
        this.bitmask = 0;
        this.phase = P.Idle;
        this.pendingBitmask = 0;
    }

    public scheduleTask(cb: () => unknown) {
        if (this.phase !== P.Idle) {
            // return this.pendingTasks.push(cb);
        }

        cb();
        // the cb did NOT schedule any renders, so we run the next task in line
        if (this.phase === P.Idle) {
            // this.runNextTask();
        }

        // TODO -
        // 1) handleIdlePhase will need to execute a task before moving to the next phase
        //
        // While the Scheduler serves a different purpose than the libuv event loop, drawing
        // inspiration would be helpful.  Here our task scheduling is done with respect to
        // render requests, whereas libuv is a constant cycle, but the idea of creating a
        // different queues is a good idea.  In Scheduler, the loop is on demand as dictated by
        // render requests.  While Idle, the Scheduler should be able to pop off any task from the
        // queue and execute it, continuing to execute until a render has been triggered.  Having separate
        // queues is also helpful...for example having a stdinQueue could allow stdin to be debounced,
        // while a taskQueue could ensure that all tasks eventually run.  Possible queues we might end up
        // needing might be:
        // - taskQueue
        // - stdinQueue
        // - bufferedWorkQueue
    }

    public scheduleRender(change?: StateChange) {
        if (change === undefined) change = StateChange.Style;

        if (this.phase === P.Idle) {
            return this.handleIdlePhase(change);
        }

        if (this.phase === P.BeforeNextTick) {
            this.bitmask |= change;
            return;
        }

        this.pendingBitmask |= change;
    }

    private handleIdlePhase(change?: StateChange) {
        this.phase = P.BeforeNextTick;
        if (change) this.bitmask |= change;

        this.process.nextTick(() => {
            this.phase = P.Busy;

            const bitmask = this.bitmask;
            this.bitmask = 0;
            this.dispatchWaiter();
            this.render(bitmask);
        });
    }

    private dispatchWaiter() {
        setTimeout(() => {
            this.phase = P.Idle;

            if (this.pendingBitmask) {
                this.bitmask = this.pendingBitmask;
                this.pendingBitmask = 0;
                this.handleIdlePhase();
            }
        }, this.debounceMs);
    }

    private get debounceMs() {
        return this.root.runtime.debounceMs;
    }
}
