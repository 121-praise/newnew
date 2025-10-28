export interface RegisterData {
  email: string;
  password: string;
  companyName: string;
  rcNumber: string;
  companyType: number;
  phoneNumber: string
}

export interface LoginData {
  email: string;
  password: string;
}