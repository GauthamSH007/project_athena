export type TeamInfo = {
  id: number;
  displayName: string;
  username: string;
};

export type LoginSuccess = {
  success: true;
  token: string;
  team: TeamInfo;
};

export type LoginFailure = {
  success: false;
  message: string;
};

export type LoginResult =
  | LoginSuccess
  | LoginFailure;