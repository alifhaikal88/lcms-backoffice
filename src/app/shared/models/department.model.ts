import {MetaObject} from '@app/shared/models/meta-object.model';

export interface Department extends MetaObject {
    code: string;
    description: string;
}

export interface DepartmentResult {
    data: Department[];
    totalSize: number;
    page: number;
}

export const initDepartment: Department = {
    id: null,
    code: "",
    description: "",
};

export const initDepartments: Department[] = [];

export const initDepartmentResult: DepartmentResult = {
    data: [], totalSize: 0, page: 0
};
