import { waitForMockApi } from "../../shared/api/waitForMockApi";

export type UserProfile = {
  id: number;
  name: string;
  email: string;
};

export type Credentials = { email: string; password: string };
export type Registration = Credentials & { name: string };

type Account = { profile: UserProfile; password: string };

export const demoAccountIds = {
  development: 1,
  research: 2,
  coursework: 3,
} as const;

const demoProfiles: UserProfile[] = [
  { id: demoAccountIds.development, name: "Камил", email: "dev@example.test" },
  { id: demoAccountIds.research, name: "Алия", email: "research@example.test" },
  {
    id: demoAccountIds.coursework,
    name: "Данияр",
    email: "course@example.test",
  },
];

const accounts = new Map<string, Account>(
  demoProfiles.map((profile) => [
    profile.email,
    { profile, password: "demo1234" },
  ]),
);
let activeAccount: Account | null = null;
let nextUserId = Math.max(...demoProfiles.map(({ id }) => id)) + 1;

function validName(value: string) {
  const name = value.trim();

  if (!name) {
    throw new Error("Укажите имя.");
  }

  return name;
}

export const authApi = {
  getCurrentUser() {
    return activeAccount?.profile ?? null;
  },

  async register({ name, email, password }: Registration) {
    await waitForMockApi();

    const normalizedEmail = email.trim().toLowerCase();

    if (accounts.has(normalizedEmail)) {
      throw new Error("Аккаунт с такой почтой уже существует.");
    }

    const profile = {
      id: nextUserId,
      name: validName(name),
      email: normalizedEmail,
    };

    nextUserId += 1;
    activeAccount = { profile, password };
    accounts.set(normalizedEmail, activeAccount);
    return profile;
  },

  async login({ email, password }: Credentials) {
    await waitForMockApi();

    const account = accounts.get(email.trim().toLowerCase());

    if (!account || account.password !== password) {
      throw new Error("Неверная почта или пароль.");
    }

    activeAccount = account;
    return account.profile;
  },

  async updateName(value: string) {
    const account = activeAccount;
    await waitForMockApi();

    if (!account || account !== activeAccount) {
      throw new Error("Войдите снова, чтобы изменить профиль.");
    }

    account.profile = { ...account.profile, name: validName(value) };
    return account.profile;
  },

  logout() {
    activeAccount = null;
  },
};
