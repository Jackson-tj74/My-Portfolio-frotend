
import { AuthHeader, BASE_URL } from "../Utils/RequestUtils";

export const APIsRequestService = {
  WelcomeAPI: async () => {
    const headers = AuthHeader('json');
    return await fetch(`${BASE_URL}/api/welcome`, { method: 'GET', headers });
  },

  SignInAPI: async (data) => {
    const headers = AuthHeader('json');
    return fetch(`${BASE_URL}/auth/login`, { body: JSON.stringify(data), method: 'POST', headers })
  },

  LogOutAPI: async () => {
    const headers = AuthHeader('json')
    return await fetch(`${BASE_URL}/auth/logout`, { method: 'POST', headers })

  },
 

  contactUsAPI: async (data) => {

    const headers = AuthHeader('json');
    return await fetch(`${BASE_URL}/auth/contact`, { body: JSON.stringify(data), method: 'POST', headers })
  },

  GetMessagesAPI: async (params = {}) => {

    const headers = AuthHeader('json');
    const query = new URLSearchParams(params).toString();
    return await fetch(`${BASE_URL}/auth/get-contacts${query ? `?${query}` : ''}`, { method: 'GET', headers })
  },
   DeleteMessageAPI: async (id) => {

    const headers = AuthHeader('json');
    return await fetch(`${BASE_URL}/auth/delete-contact/${id}`, { method: 'DELETE', headers })
  },

  GetDashboardStatsAPI: async () => {
    const headers = AuthHeader('json');
    return await fetch(`${BASE_URL}/auth/dashboard-stats`, { method: 'GET', headers });
  },

  UpdateMessageStatusAPI: async (id, status) => {
    const headers = AuthHeader('json');
    return await fetch(`${BASE_URL}/auth/contact/${id}/status`, {
      method: 'PATCH', headers, body: JSON.stringify({ status }),
    });
  },

    GetProfileAPI: async () => {
    const headers = AuthHeader('json');
    return await fetch(`${BASE_URL}/auth/profile`, { method: 'GET', headers })
  },
  
  EditProfileAPI: async (data) => {
    const headers = AuthHeader("form-data");
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('phone', data.phone);
    formData.append('location', data.location);
    data.avatar && formData.append('avatar', data.avatar);

    return fetch(`${BASE_URL}/auth/edit-profile`, {
      body: formData,
      method: "PATCH",
      headers,
    });
  },

 
  DeleteAccountAPI: async () => {
  const headers = AuthHeader('json');

  return await fetch(`${BASE_URL}/auth/delete-account`, {
    method: "DELETE",
    headers,
  });
},

  GetPublicContentAPI: async (kind, params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${BASE_URL}/content/${kind}${query ? `?${query}` : ''}`, { method: 'GET' });
  },

  GetAdminContentAPI: async (kind, params = {}) => {
    const headers = AuthHeader('json');
    const query = new URLSearchParams(params).toString();
    return fetch(`${BASE_URL}/content/admin/${kind}${query ? `?${query}` : ''}`, { method: 'GET', headers });
  },

  CreateContentAPI: async (kind, data) => {
    const isFormData = data instanceof FormData;
    const headers = AuthHeader(isFormData ? 'form-data' : 'json');
    return fetch(`${BASE_URL}/content/admin/${kind}`, { 
      method: 'POST', 
      headers, 
      body: isFormData ? data : JSON.stringify(data) 
    });
  },

  UpdateContentAPI: async (kind, id, data) => {
    const isFormData = data instanceof FormData;
    const headers = AuthHeader(isFormData ? 'form-data' : 'json');
    return fetch(`${BASE_URL}/content/admin/${kind}/${id}`, { 
      method: 'PATCH', 
      headers, 
      body: isFormData ? data : JSON.stringify(data) 
    });
  },

  DeleteContentAPI: async (kind, id) => {
    const headers = AuthHeader('json');
    return fetch(`${BASE_URL}/content/admin/${kind}/${id}`, { method: 'DELETE', headers });
  },

  GetPortfolioSettingsAPI: async () => fetch(`${BASE_URL}/content/settings`, { method: 'GET' }),
  GetAdminPortfolioSettingsAPI: async () => {
    const headers = AuthHeader('json');
    return fetch(`${BASE_URL}/content/admin-settings`, { method: 'GET', headers });
  },
  UpdatePortfolioSettingAPI: async (key, value) => {
    const headers = AuthHeader('json');
    return fetch(`${BASE_URL}/content/admin-settings/${key}`, { method: 'PUT', headers, body: JSON.stringify({ value }) });
  },
  UpdatePortfolioSettingImageAPI: async (key, file) => {
    const formData = new FormData();
    formData.append("settingImage", file);
    return fetch(`${BASE_URL}/content/admin-settings/${key}`, { method: "PUT", headers: AuthHeader("form-data"), body: formData });
  },

  GetNotificationsAPI: async (params = {}) => {
    const headers = AuthHeader('json'); const query = new URLSearchParams(params).toString();
    return fetch(`${BASE_URL}/notifications${query ? `?${query}` : ''}`, { method: 'GET', headers });
  },
  MarkNotificationReadAPI: async (id) => fetch(`${BASE_URL}/notifications/${id}/read`, { method: 'PATCH', headers: AuthHeader('json') }),
  MarkAllNotificationsReadAPI: async () => fetch(`${BASE_URL}/notifications/read-all`, { method: 'PATCH', headers: AuthHeader('json') }),
  DeleteNotificationAPI: async (id) => fetch(`${BASE_URL}/notifications/${id}`, { method: 'DELETE', headers: AuthHeader('json') }),

  GetAIConfigAPI: async () => fetch(`${BASE_URL}/ai/config`, { method: 'GET' }),
  SendAIMessageAPI: async (sessionId, message) => fetch(`${BASE_URL}/ai/chat`, { method: 'POST', headers: AuthHeader('json'), body: JSON.stringify({ sessionId, message }) }),
  SendAIFeedbackAPI: async (sessionId, visitorEmail = "") => fetch(`${BASE_URL}/ai/feedback`, { method: 'POST', headers: AuthHeader('json'), body: JSON.stringify({ sessionId, visitorEmail }) }),
  GetAIHistoryAPI: async (sessionId) => fetch(`${BASE_URL}/ai/history/${encodeURIComponent(sessionId)}`, { method: 'GET' }),
  ClearAIHistoryAPI: async (sessionId) => fetch(`${BASE_URL}/ai/history/${encodeURIComponent(sessionId)}`, { method: 'DELETE' }),
  GetAIAnalyticsAPI: async () => fetch(`${BASE_URL}/ai/analytics`, { method: 'GET', headers: AuthHeader('json') }),

}



 
 


