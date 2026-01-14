export type AuthResponse = {
  token: string;
  user: {
    id: number;
    email: string;
    onboarding_completed?: boolean;
  };
};
