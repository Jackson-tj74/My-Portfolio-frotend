import { useState } from "react";
import { AuthContext } from "./authContext";

const getStoredAuth = () => {
  try {
    const storedUser = localStorage.getItem("chatUser");
    const storedToken = localStorage.getItem("token");
    const user = storedUser ? JSON.parse(storedUser) : null;
    const tokenIsValid = storedToken && !["undefined", "null"].includes(storedToken);

    if (tokenIsValid && (user?.id || user?._id || user?.email)) {
      return { user, token: storedToken };
    }

    localStorage.removeItem("chatUser");
    localStorage.removeItem("token");
  } catch {
    localStorage.removeItem("chatUser");
    localStorage.removeItem("token");
  }

  return { user: null, token: null };
};

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getStoredAuth);

  const login = (data) => {
    if (!data?.user || !data?.token) return false;
    localStorage.setItem("chatUser", JSON.stringify(data.user));
    localStorage.setItem("token", data.token);
    setAuth({ user: data.user, token: data.token });
    return true;
  };

  const logout = () => {
    localStorage.removeItem("chatUser");
    localStorage.removeItem("token");
    setAuth({ user: null, token: null });
  };

  return (
    <AuthContext.Provider
      value={{
        ...auth,
        login,
        logout,
        loading: false,
        isAuthenticated: Boolean(auth.user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
