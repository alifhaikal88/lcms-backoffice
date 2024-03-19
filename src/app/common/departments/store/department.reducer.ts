import {Action, createReducer, on} from '@ngrx/store';
import {
    findDepartmentByCodeSuccessAction,
    findDepartmentsSuccessAction,
    findPagedDepartmentsSuccessAction
} from '@app/common/departments/store/department.action';
import {DepartmentState, initState} from '@app/common/departments/store/department.state';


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
