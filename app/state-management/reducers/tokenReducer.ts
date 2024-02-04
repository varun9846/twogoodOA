interface Action {
  type: "ADD" | "RESET";
  payload: string;
}

export interface AddToken {
  type: "ADD";
  payload: {
    token: string;
    expiresIn: number;
  };
}
interface RemoveToken {
  type: "RESET";
  payload: {
    token: string;
    expiresIn: number;
  };
}

export type TokenAction = AddToken | RemoveToken;

const tokenReducer = (state: string, action: TokenAction) => {
  switch (action.type) {
    case "ADD":
      return [action.payload];

    case "RESET":
      return [action.payload];
    default:
      return state;
  }
};
export default tokenReducer;
