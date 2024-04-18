import {UnitCode} from "@app/shared/models/unit-code.model";

export interface TaskCount {
    assigned: number;
    pooled: number;
    archived: number;
}


export const initTaskCount: TaskCount = {
    archived: 0, assigned: 0, pooled: 0
};
