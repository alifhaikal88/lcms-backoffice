import {UniversityCode} from "@app/shared/models/university-code.model";

export interface EducationWithdrawalTaskStarter {
    militaryId: string;
    universityCode: UniversityCode;
    receiptDate:Date;
    receiptNo:string;
}


export const initEducationWithdrawalDrafter: EducationWithdrawalTaskStarter = {
    receiptDate: undefined, receiptNo: "",
    universityCode: undefined,
    militaryId: ""
};

