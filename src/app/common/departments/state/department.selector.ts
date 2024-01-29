import {createSelector} from '@ngrx/store';
import {selectCommonState} from '@app/common/common.state';

export const selectDepartmentState = createSelector(selectCommonState, state => state.departmentState);
export const selectDepartmentResult = createSelector(selectDepartmentState, state => state.departmentResult);
export const selectDepartments = createSelector(selectDepartmentState, state => state.departments);
export const selectDepartment = createSelector(selectDepartmentState, state => state.department);
