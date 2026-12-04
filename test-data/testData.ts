export const USERS = {
  standard: {
    username: "standard_user",
    password: "secret_sauce",
  },
  lockedOut: {
    username: "locked_out_user",
  },
  invalidPassword: {
    password: "wrong_password",
  },
} as const;
export const CHECKOUT_DATA = {
  valid: {
    fistName: "Bob",
    lastName: "Marley",
    zipCode: "02108",
  },
  missingFirstName: {
    fistName: "",
    lastName: "Stalone",
    zipCode: "10001",
  },
} as const;
