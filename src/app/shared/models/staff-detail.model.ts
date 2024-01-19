import {initUserDetailState, UserDetail} from '@app/shared/models/user-detail.model';
import {StaffStatus} from "@app/shared/models/staff-status.enum";
import {StateCode} from "@app/shared/models/state-code.model";


export interface StaffDetail {
    name: string;
    realName: string;
    email: string;
    identityNo: string;
    phone: string;
    mobile: string;
    address1: string;
    address2: string;
    address3: string;
    postcode: string;
    stateCode: StateCode | null;
    status: string;
    staffStatus: StaffStatus;
}

export const initStaffDetailState: StaffDetail = {
    name: "",
    realName: "",
    email: "",
    identityNo: "",
    phone: "",
    mobile: "",
    address1: "",
    address2: "",
    address3: "",
    postcode: "",
    stateCode: null,
    status: "",
    staffStatus: StaffStatus.ACTIVE,
};



