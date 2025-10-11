// Base URL configuration
const baseUrl = "http://192.168.29.246:8000/";
const apiUrl = baseUrl + "api/";

export const imageUrl = () => `${baseUrl}storage/`;

// API Actions (Endpoints) - for use with sendRequest
export const apiActions = {
  // App version endpoint
  app_version: "app-version",

  // Authentication endpoints
  login: "auth/login",
  register: "auth/register",
  logout: "auth/logout",
  user_profile: "auth/user",

  // User management endpoints
  users: "users",
  user_by_id: "users/{id}",

  // NFC Card management endpoints
  nfc_cards: "nfc-cards",
  register_nfc_card: "nfc-cards/register",
  nfc_card_by_id: "nfc-cards/{id}",
  deactivate_nfc_card: "nfc-cards/{id}/deactivate",
  nfc_card_by_card_id: "nfc-cards/card/{nfc_id}",
  user_by_nfc_id: "user/{nfc_id}",

  // Attendance management endpoints
  attendances: "attendances",
  attendance_by_date: "attendances/date/{date}",
  recent_attendance: "attendances/recent",
  monthly_attendance: "attendances/monthly/{date}",

  // Report management endpoints
  report: "attendances/staff-report",
  detailed_statistics: "attendances/detailed-statistics/{date}",
  export_excel: "attendances/staff-report/export-excel",

  // Staff Leave management endpoints
  staff_leaves: "staff-leaves",
  staff_leave_details: "staff-leaves/details/{date}",
  approve_staff_leave: "staff-leaves/{id}/approve",
  reject_staff_leave: "staff-leaves/{id}/reject",
  holidays: "holidays",
  month_holidays: "holidays/month",

  // Reports endpoints
  reports: "reports",
  staff_report_details: "reports/{id}",
};

// API URL generator - for direct URL access
export const api = {
  // App version endpoint
  get appVersion() {
    return `${apiUrl}app-version`;
  },

  // Authentication endpoints
  get register() {
    return `${apiUrl}auth/register`;
  },
  get login() {
    return `${apiUrl}auth/login`;
  },
  get logout() {
    return `${apiUrl}auth/logout`;
  },
  get userProfile() {
    return `${apiUrl}auth/user`;
  },

  // User management endpoints
  get users() {
    return `${apiUrl}users`;
  },
  getUserById(id: string | number) {
    return `${apiUrl}users/${id}`;
  },
  deleteUserById(id: string | number) {
    return `${apiUrl}users/${id}`;
  },

  // NFC Card management endpoints
  get nfcCards() {
    return `${apiUrl}nfc-cards`;
  },
  registerNfcCard() {
    return `${apiUrl}nfc-cards/register`;
  },
  getNfcCardById(id: string | number) {
    return `${apiUrl}nfc-cards/${id}`;
  },
  deactivateNfcCard(id: string | number) {
    return `${apiUrl}nfc-cards/${id}/deactivate`;
  },
  getNfcCardByCardId(nfc_id: string) {
    return `${apiUrl}nfc-cards/card/${nfc_id}`;
  },
  getUserByNfcId(nfc_id: string) {
    return `${apiUrl}user/${nfc_id}`;
  },

  // Attendance management endpoints
  get attendances() {
    return `${apiUrl}attendances`;
  },
  getAttendanceByDate(date: string) {
    return `${apiUrl}attendances/date/${date}`;
  },
  getRecentAttendance(date?: string) {
    return date
      ? `${apiUrl}attendances/recent/${date}`
      : `${apiUrl}attendances/recent`;
  },
  getMonthlyAttendance(date: string) {
    return `${apiUrl}attendances/monthly/${date}`;
  },

  // Report management endpoints
  getReport(user_id: string, start_date: string, end_date: string) {
    return `${apiUrl}attendances/staff-report?user_id=${user_id}&start_date=${start_date}&end_date=${end_date}`;
  },
  getDetailedStatistics(date: string) {
    return `${apiUrl}attendances/detailed-statistics/${date}`;
  },
  getExcelSheet(user_id: string, start_date: string, end_date: string) {
    return `${apiUrl}attendances/staff-report/export-excel?user_id=${user_id}&start_date=${start_date}&end_date=${end_date}`;
  },

  // Staff Leave management endpoints
  get staffLeaves() {
    return `${apiUrl}staff-leaves`;
  },
  getStaffLeaveDetails(date: string | number) {
    return `${apiUrl}staff-leaves/details/${date}`;
  },
  approveStaffLeave(id: string | number) {
    return `${apiUrl}staff-leaves/${id}/approve`;
  },
  rejectStaffLeave(id: string | number) {
    return `${apiUrl}staff-leaves/${id}/reject`;
  },
  holidays() {
    return `${apiUrl}holidays`;
  },
  getMonthHolidays() {
    return `${apiUrl}holidays/month`;
  },

  // Reports endpoints
  get reports() {
    return `${apiUrl}reports`;
  },
  getStaffReportDetails(id: string | number) {
    return `${apiUrl}reports/${id}`;
  },
};

// Export common interfaces for requests
export interface ApiResponse {
  success: boolean;
  message?: string;
  data?: any;
}

export interface RegisterRequest {
  first_name: string;
  last_name: string;
  email_id: string;
  number: string;
  password: string;
  password_confirmation: string;
  role_id: number;
  nfc_id?: string;
  photo?: File;
}

export interface LoginRequest {
  email_id: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email_id: string;
}

export interface ResetPasswordRequest {
  email_id: string;
  token: string;
  password: string;
  password_confirmation: string;
}

export default api;
