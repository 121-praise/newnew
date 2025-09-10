import * as jose from "jose";

export const isTokenExpired = (token: string | null): boolean => {
  if (!token) return true;

  try {
    const decodedToken = jose.decodeJwt(token);
    const currentTime = Date.now() / 1000;
    if (!decodedToken.exp) return true;
    return decodedToken.exp < currentTime;
  } catch {
    return true;
  }
};