import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectDepartmentState = createSelector(selectCommonModuleState, state => state.departmentState);
export const selectDepartmentResult = createSelector(selectDepartmentState, state => state.departmentResult);
export const selectDepartments = createSelector(selectDepartmentState, state => state.departments);
export const selectDepartment = createSelector(selectDepartmentState, state => state.department);
