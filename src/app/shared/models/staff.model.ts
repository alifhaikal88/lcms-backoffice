import {User} from '@app/shared/models/user.model';
import {StaffStatus} from "@app/shared/models/staff-status.enum";

export interface Staff {
    staffNo: string;
    email: string;
    name: string;
    realName: string;
    phone: string;
    role: number;
    user?: User | null;
    staffStatus: StaffStatus ;
}

export interface StaffResult {
    data: Staff[];
    totalSize: number;
    page: number;
}


export const initStaffsState: Staff[] = [];

export const initStaffResultState: StaffResult = {
    data: [],
    totalSize: 0,
    page: 0
};

export const initStaffState: Staff = {
    email: "",
    name: "",
    realName: "",
    phone: "",
    role: 0,
    staffNo: "",
    user: null,
    staffStatus: StaffStatus.ACTIVE
};



