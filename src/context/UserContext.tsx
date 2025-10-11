import {
  createContext,
  FC,
  ReactNode,
  useContext,
  useLayoutEffect,
  useState,
} from "react";
import { getUserRole, isEmpty } from "../utils/helper";
import { getStoreValue } from "../utils/storage";

interface UserRoleType {
  admin: boolean;
  staff: boolean;
}

export interface UserDetailsType {
  address?: string;
  client?: any;
  email: string;
  first_name: string;
  last_name: string;
  joining_date: string; // Added joining date
  role: {
    role_id: number; // 1=admin, 2=staff
    role_name: string;
  };
  staff_id: number | null;
  photo?: string; // Added photo URL
  device_token?: string; // Added device token for push notifications
  remember_token?: string; // Added remember token
}

interface UserContextProps {
  userRole: UserRoleType;
  user: UserDetailsType;
  user_id: Number;
  staff_id: number | null;
  getUserDetails: () => void;
  resetUserDetails: () => void;
  isAuthenticated: boolean;
  // Helper methods
  getFullName: () => string;
  getRoleName: () => string;
  hasPhoto: () => boolean;
}

const initialUserRole: UserRoleType = {
  admin: false,
  staff: false,
};

// Default user structure to avoid undefined errors
const defaultUser: UserDetailsType = {
  email: "",
  first_name: "",
  last_name: "",
  joining_date: "",
  role: {
    role_id: 0,
    role_name: "",
  },
  staff_id: null,
};

const UserContext = createContext<UserContextProps | undefined>(undefined);

export const UserProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [userRole, setUserRole] = useState<UserRoleType>(initialUserRole);
  const [userDetails, setUserDetails] = useState<UserDetailsType>(
    getStoreValue({ key: "user", type: "any" }) || defaultUser
  );

  useLayoutEffect(() => {
    getUserDetails();
  }, []);

  const getUserDetails = () => {
    const user: UserDetailsType =
      getStoreValue({ key: "user", type: "any" }) || defaultUser;
    setUserRole(getUserRole({ user }));
    setUserDetails(user);
  };

  const resetUserDetails = () => {
    setUserDetails(defaultUser);
    setUserRole(initialUserRole);
  };

  // Helper method to get full name
  const getFullName = (): string => {
    if (!userDetails) return "";
    return `${userDetails.first_name} ${userDetails.last_name}`.trim();
  };

  // Helper method to get role name
  const getRoleName = (): string => {
    if (!userDetails?.role) return "";
    return (
      userDetails.role.role_name ||
      (userDetails.role.role_id === 1 ? "Admin" : "Staff")
    );
  };

  // Helper method to check if user has photo
  const hasPhoto = (): boolean => {
    return !isEmpty(userDetails?.photo);
  };

  // Helper method to get formatted joining date
  const getFormattedJoiningDate = (): string => {
    if (!userDetails?.joining_date) return "";

    try {
      const date = new Date(userDetails.joining_date);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch (error) {
      return userDetails.joining_date;
    }
  };

  const user_id = !isEmpty(userDetails?.client) ? userDetails?.client : null;
  const staff_id = !isEmpty(userDetails?.staff_id)
    ? userDetails?.staff_id
    : null;

  const isAuthenticated =
    !isEmpty(userDetails) &&
    !isEmpty(getStoreValue({ key: "token" })) &&
    userDetails.email !== "";

  return (
    <UserContext.Provider
      value={{
        user_id,
        userRole,
        user: userDetails,
        getUserDetails,
        resetUserDetails,
        isAuthenticated,
        staff_id,
        // Helper methods
        getFullName,
        getRoleName,
        hasPhoto,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};

// Custom hook for user utilities
export const useUserUtils = () => {
  const { user } = useUser();

  const Admin = (): boolean => user?.role?.role_id === 1;
  const Staff = (): boolean => user?.role?.role_id === 2;

  const getInitials = (): string => {
    if (!user) return "";
    const first = user.first_name?.charAt(0) || "";
    const last = user.last_name?.charAt(0) || "";
    return `${first}${last}`.toUpperCase();
  };

  const getJoiningDuration = (): string => {
    if (!user?.joining_date) return "";

    try {
      const joinDate = new Date(user.joining_date);
      const today = new Date();
      const diffTime = Math.abs(today.getTime() - joinDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      const diffYears = Math.floor(diffDays / 365);
      const diffMonths = Math.floor((diffDays % 365) / 30);

      if (diffYears > 0) {
        return `${diffYears} year${
          diffYears > 1 ? "s" : ""
        } ${diffMonths} month${diffMonths > 1 ? "s" : ""}`;
      }
      return `${diffMonths} month${diffMonths > 1 ? "s" : ""}`;
    } catch (error) {
      return "";
    }
  };

  return {
    Admin,
    Staff,
    getInitials,
    getJoiningDuration,
  };
};

export default UserContext;
