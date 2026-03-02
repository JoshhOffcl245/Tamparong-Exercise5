interface Account {
  email: string;
  password: string;
}

let registeredAccounts: Map<string, Account> = new Map();

export const authService = {
  async isEmailRegistered(email: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(registeredAccounts.has(email.toLowerCase()));
      }, 300);
    });
  },

  async verifyCredentials(email: string, password: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const account = registeredAccounts.get(email.toLowerCase());
        resolve(account ? account.password === password : false);
      }, 300);
    });
  },

  async registerEmail(email: string, password: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        registeredAccounts.set(email.toLowerCase(), { email, password });
        resolve(true);
      }, 300);
    });
  },

  async getAllRegisteredEmails(): Promise<string[]> {
    return Array.from(registeredAccounts.keys());
  },

  async clearAllEmails(): Promise<void> {
    registeredAccounts.clear();
  },
};
