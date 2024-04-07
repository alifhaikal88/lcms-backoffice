import {MetaObject} from '@app/shared/models/meta-object.model';
import {Department} from "@app/shared/models/department.model";

export interface DashboardPage extends MetaObject {
    code: string;
    description: string;
    uri: string;
    department: Department;
}

export interface DashboardPageResult {
    data: DashboardPage[];
    totalSize: number;
    page: number;
}

export const initDashboardPage: DashboardPage = {
    department: undefined, uri: "",
    id: null,
    code: "",
    description: ""
};

export const initDashboardPages: DashboardPage[] = [];

export const initDashboardPageResult: DashboardPageResult = {
    data: [], totalSize: 0, page: 0
};
