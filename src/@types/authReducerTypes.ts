import type { UserType } from "./userType";

type AuthState = {
  user: UserType | null;
  isAuthenticated: boolean;
};

type AuthAction = { type: "login"; payload: UserType } | { type: "logout" };

export type { AuthState, AuthAction };
