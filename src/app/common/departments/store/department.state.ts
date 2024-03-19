import {
    Department,
    DepartmentResult,
    initDepartment,
    initDepartmentResult,
    initDepartments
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
