import React from "react";
import { User } from "../types/users";
import Loading from "../components/Loading";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosInstance";
import endpoints from "../api/endpoints";

type ContextType = {
  user: User | null;
};

const UserContext = React.createContext<ContextType | null>(null);

interface UserProviderProps {
  children: React.ReactNode;
}

const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);

  const navigate = useNavigate();

  React.useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      axios
        .get(endpoints.token_verify)
        .then((response) => {
          setUser(JSON.parse(storedUser));
        })
        .catch((error) => {
          localStorage.removeItem("user");
          navigate("/login");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      navigate("/login");
    }
  }, []);

  return loading ? (
    <Loading className="h-lvh" />
  ) : (
    <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>
  );
};

export default UserProvider;

export const useUser = () => {
  const context = React.useContext(UserContext);
  if (context === null) {
    throw new Error("User must login first");
  }
  return context;
};
