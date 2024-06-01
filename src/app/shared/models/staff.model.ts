import {User} from '@app/shared/models/user.model';
import {StaffStatus} from "@app/shared/models/staff-status.enum";
import {PositionCode} from "@app/shared/models/position-code.model";

export interface Staff {
    staffNo: string;
    email: string;
    name: string;
    realName: string;
    phone: string;
    role: number;
    user?: User | null;
    staffStatus: StaffStatus;
    positionCode: PositionCode;
}

export interface StaffResult {
    data: Staff[];
    totalSize: number;
    page: number;
}


export const initStaffs: Staff[] = [];

export const initStaffResult: StaffResult = {
    data: [],
    totalSize: 0,
    page: 0
};

export const initStaff: Staff = {
    positionCode: undefined,
    email: "",
    name: "",
    realName: "",
    phone: "",
    role: 0,
    staffNo: "",
    user: null,
    staffStatus: StaffStatus.ACTIVE
};



