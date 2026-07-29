
import { createContext, useState, useEffect, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const storedUser = localStorage.getItem("chatUser");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken && storedToken !== "undefined" && storedToken !== "null") {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser?.id || parsedUser?._id || parsedUser?.email) {
          setUser(parsedUser);
          setToken(storedToken);
        } else {
          localStorage.removeItem("chatUser");
          localStorage.removeItem("token");
        }
      } catch {
        localStorage.removeItem("chatUser");
        localStorage.removeItem("token");
      }
    }

    setLoading(false);
  }, []);


  const login = (data) => {
    if (!data?.user || !data?.token) return false;
    setUser(data.user);
    setToken(data.token);

    localStorage.setItem("chatUser", JSON.stringify(data.user));
    localStorage.setItem("token", data.token);
    return true;
  };

  
  const logout = () => {
    setUser(null);
    setToken(null);

    localStorage.removeItem("chatUser");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        loading,
        isAuthenticated: !!user,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
