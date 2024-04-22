import {initUserRegisterer, UserDetail} from "@app/shared/models/user-registerer.model";


export interface StaffRegisterer extends UserDetail {

}

export const initStaffRegisterer: StaffRegisterer = {
    ...initUserRegisterer
};



