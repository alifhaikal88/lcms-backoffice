import {
    initDepartmentResult,
    initDepartments,
    initDepartment,
    Department,
    DepartmentResult
} from '@app/shared/models/department.model';

export interface DepartmentState {
    departmentResult: DepartmentResult;
    departments: Department[];
    department: Department;
}


export const initState: DepartmentState = {
    department: initDepartment,
    departments: initDepartments,
    departmentResult: initDepartmentResult,
};
