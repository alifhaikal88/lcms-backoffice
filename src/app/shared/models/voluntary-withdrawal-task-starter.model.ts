import {UniversityCode} from "@app/shared/models/university-code.model";

export interface VoluntaryWithdrawalTaskStarter {
    militaryId: string;
}


export const initVoluntaryWithdrawalDrafter: VoluntaryWithdrawalTaskStarter = {
    militaryId: ""
};

