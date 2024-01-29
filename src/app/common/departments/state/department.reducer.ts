import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedDepartmentsSuccessAction,
    findDepartmentByCodeSuccessAction,
    findDepartmentsSuccessAction
} from '@app/common/departments/state/department.action';
import {initState, DepartmentState} from '@app/common/departments/state/department.state';


const reducer = createReducer(
    initState,
    on(findPagedDepartmentsSuccessAction, (state, result) => {
        return {...state, departmentResult: result};
    }),
    on(findDepartmentByCodeSuccessAction, (state, department) => {
        return {...state, department};
    }),
    on(findDepartmentsSuccessAction, (state, {departments}) => {
        return {...state, departments};
    }),
);

export function departmentReducer(state: DepartmentState | undefined, action: Action) {
    return reducer(state, action);
}
