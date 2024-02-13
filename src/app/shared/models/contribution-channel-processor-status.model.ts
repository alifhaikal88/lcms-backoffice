export interface ContributionChannelProcessorStatus {
    isUploading: boolean,
    isUploaded: boolean,
    isError: boolean,
    errorMsg: string
}

export const initContributionChannelProcessorStatus: ContributionChannelProcessorStatus = {
    errorMsg: "", isError: false, isUploading: false, isUploaded: false
};
