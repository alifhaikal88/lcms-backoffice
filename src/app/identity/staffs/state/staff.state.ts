import {
    initStaffResult,
    initStaff,
    Staff,
    StaffResult
} from '@app/shared/models/staff.model';
import {initStaffDetail, StaffDetail} from "@app/shared/models/staff-detail.model";

export interface StaffState {
    staffResult: StaffResult;
    staff: Staff;
    staffs: Staff[];
    staffDetail: StaffDetail;
}


export const initState: StaffState = {
    staff: initStaff,
    staffs: [],
    staffResult: initStaffResult,
    staffDetail: initStaffDetail
};
