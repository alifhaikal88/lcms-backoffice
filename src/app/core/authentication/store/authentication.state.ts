export interface AuthenticationState {
    isAuthenticated: boolean;
    isLoading: boolean;
    accessToken: string | null;
    status: string | null;
    error?: string | null;
}

export const initState: AuthenticationState = {
    isAuthenticated: false,
    isLoading: false,
    accessToken: null,
    status: null,
    error: null
};
