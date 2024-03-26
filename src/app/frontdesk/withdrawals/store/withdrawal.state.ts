import {
    initProgramWithdrawal,
    initProgramWithdrawalResult,
    initProgramWithdrawalTaskResult,
    initProgramWithdrawalTaskSummary,
    ProgramWithdrawal,
    ProgramWithdrawalResult,
    ProgramWithdrawalTaskSummary,
    ProgramWithdrawalTaskSummaryResult
} from '@app/shared/models/program-withdrawal.model';
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";
import {
    initWithdrawalEligibilityResult,
    WithdrawalEligibilityResult
} from "@app/shared/models/withdrawal-eligibility-result.model";
import {
    HajjWithdrawal,
    HajjWithdrawalResult,
    HajjWithdrawalTaskSummary,
    HajjWithdrawalTaskSummaryResult,
    initHajjWithdrawal,
    initHajjWithdrawalResult,
    initHajjWithdrawalTaskResult,
    initHajjWithdrawalTaskSummary
} from "@app/shared/models/hajj-withdrawal.model";
import {
    HousingWithdrawal,
    HousingWithdrawalResult,
    HousingWithdrawalTaskSummary,
    HousingWithdrawalTaskSummaryResult,
    initHousingWithdrawal,
    initHousingWithdrawalResult,
    initHousingWithdrawalTaskResult,
    initHousingWithdrawalTaskSummary
} from "@app/shared/models/housing-withdrawal.model";
import {
    EducationWithdrawal,
    EducationWithdrawalResult,
    EducationWithdrawalTaskSummary,
    EducationWithdrawalTaskSummaryResult,
    initEducationWithdrawal,
    initEducationWithdrawalResult,
    initEducationWithdrawalTaskResult,
    initEducationWithdrawalTaskSummary
} from "@app/shared/models/education-withdrawal.model";
import {
    initWithdrawalTracker,
    initWithdrawalTrackers,
    WithdrawalTracker
} from "@app/shared/models/withdrawal-tracker.model";

export interface WithdrawalState {
    withdrawalTracker: WithdrawalTracker;
    withdrawalTrackers: WithdrawalTracker[];
    programWithdrawalEligibilityResult: WithdrawalEligibilityResult;
    programWithdrawalTaskResult: ProgramWithdrawalTaskSummaryResult;
    programWithdrawalTask: ProgramWithdrawalTaskSummary;
    programWithdrawalResult: ProgramWithdrawalResult;
    programWithdrawal: ProgramWithdrawal;
    programWithdrawalDocuments: WithdrawalDocument[];
    programWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    hajjWithdrawalEligibilityResult: WithdrawalEligibilityResult;
    hajjWithdrawalTaskResult: HajjWithdrawalTaskSummaryResult;
    hajjWithdrawalTask: HajjWithdrawalTaskSummary;
    hajjWithdrawalResult: HajjWithdrawalResult;
    hajjWithdrawal: HajjWithdrawal;
    hajjWithdrawalDocuments: WithdrawalDocument[];
    hajjWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    housingWithdrawalEligibilityResult: WithdrawalEligibilityResult;
    housingWithdrawalTaskResult: HousingWithdrawalTaskSummaryResult;
    housingWithdrawalTask: HousingWithdrawalTaskSummary;
    housingWithdrawalResult: HousingWithdrawalResult;
    housingWithdrawal: HousingWithdrawal;
    housingWithdrawalDocuments: WithdrawalDocument[];
    housingWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    educationWithdrawalEligibilityResult: WithdrawalEligibilityResult;
    educationWithdrawalTaskResult: EducationWithdrawalTaskSummaryResult;
    educationWithdrawalTask: EducationWithdrawalTaskSummary;
    educationWithdrawalResult: EducationWithdrawalResult;
    educationWithdrawal: EducationWithdrawal;
    educationWithdrawalDocuments: WithdrawalDocument[];
    educationWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
}

export const initState: WithdrawalState = {
    withdrawalTracker:initWithdrawalTracker,
    withdrawalTrackers:initWithdrawalTrackers,
    programWithdrawalEligibilityResult: initWithdrawalEligibilityResult,
    programWithdrawalTaskResult: initProgramWithdrawalTaskResult,
    programWithdrawalTask: initProgramWithdrawalTaskSummary,
    programWithdrawalResult: initProgramWithdrawalResult,
    programWithdrawal: initProgramWithdrawal,
    programWithdrawalDocuments: initWithdrawalDocuments,
    programWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    hajjWithdrawalEligibilityResult: initWithdrawalEligibilityResult,
    hajjWithdrawalTaskResult: initHajjWithdrawalTaskResult,
    hajjWithdrawalTask: initHajjWithdrawalTaskSummary,
    hajjWithdrawalResult: initHajjWithdrawalResult,
    hajjWithdrawal: initHajjWithdrawal,
    hajjWithdrawalDocuments: initWithdrawalDocuments,
    hajjWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    housingWithdrawalEligibilityResult: initWithdrawalEligibilityResult,
    housingWithdrawalTaskResult: initHousingWithdrawalTaskResult,
    housingWithdrawalTask: initHousingWithdrawalTaskSummary,
    housingWithdrawalResult: initHousingWithdrawalResult,
    housingWithdrawal: initHousingWithdrawal,
    housingWithdrawalDocuments: initWithdrawalDocuments,
    housingWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    educationWithdrawalEligibilityResult: initWithdrawalEligibilityResult,
    educationWithdrawalTaskResult: initEducationWithdrawalTaskResult,
    educationWithdrawalTask: initEducationWithdrawalTaskSummary,
    educationWithdrawalResult: initEducationWithdrawalResult,
    educationWithdrawal: initEducationWithdrawal,
    educationWithdrawalDocuments: initWithdrawalDocuments,
    educationWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
};
