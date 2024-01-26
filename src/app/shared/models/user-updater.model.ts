import {StateCode} from '@app/shared/models/state-code.model';


export interface UserUpdater {
    realName: string;
    email: string;
    identityNo: string;
    phone: string;
    mobile: string;
    address1: string;
    address2: string;
    address3: string;
    postcode: string;
    stateCode: StateCode;
    status: string;
}


export const initUserUpdater: UserUpdater = {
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
};

