import { authStorage } from "@/src/services/authStorage";
import { AuthResponse } from "@/src/types/auth";


const API_URL = "https://858e093e0ec9.ngrok-free.app";

type ApiResponse<T> = {
  data?: T;
  error?: string;
};

async function request<T>(
  url: string,
  options?: RequestInit
): Promise<{ data?: T; error?: string }> {
  try {
    const res = await fetch(`${API_URL}${url}`, {
      ...options,  // ✅ Spread options FIRST
      headers: {   // ✅ Then override/merge headers
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
    });

    let json: any = null;
    try {
      json = await res.json();
    } catch {
      // not JSON
    }

    if (!res.ok) {
      if (Array.isArray(json?.errors) && json.errors.length > 0) {
        return { error: String(json.errors[0]) };
      }

      if (json?.errors && typeof json.errors === "object") {
        const firstKey = Object.keys(json.errors)[0];
        const firstMessage = json.errors[firstKey]?.[0];
        return { error: String(firstMessage) };
      }

      if (typeof json?.message === "string") {
        return { error: json.message };
      }

      if (typeof json?.error === "string") {
        return { error: json.error };
      }

      return { error: "Something went wrong" };
    }

    return { data: json as T };
  } catch (e: any) {
    return { error: e?.message ?? "Network error" };
  }
}


export const api = {
  register: (
    email: string,
    password: string,
    passwordConfirmation: string
  ) =>
    request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
        password_confirmation: passwordConfirmation,
      }),
    }),

  login: (email: string, password: string) =>
    request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  getOnboardingStatus: async () => {
    const token = await authStorage.getToken();
    return request<{
      completed: boolean;
      current_step?: string;
    }>("/onboarding/status", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  updateBasicProfile: async (data: {
    first_name: string;
    age: number;
    sex: string;
    height_cm: number;
    weight_kg: number;
  }) => {
    const token = await authStorage.getToken();
    return request("/onboarding/basic-profile", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),  // ✅
    });
  },

  updateGoals: async (data: {
    goal: string;
    experience_level: string;
  }) => {
    const token = await authStorage.getToken();
    return request("/onboarding/goals", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),  // ✅
    });
  },

  updateSetup: async (data: {
    equipment: string;
    days_per_week: number;
    program_duration_weeks: number;
  }) => {
    const token = await authStorage.getToken();
    return request("/onboarding/setup", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),  // ✅
    });
  },

  updateSafety: async (data: {
    injuries: string[];
  }) => {
    const token = await authStorage.getToken();
    return request("/onboarding/safety", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),  // ✅
    });
  },

  getWorkoutInfo: async () => {
    const token = await authStorage.getToken();

    return request<{
      goal: string;
      days_per_week: number;
      program_duration_weeks: number;
      equipment: string;
      experience_level: string;
    }>("/onboarding/workout-info", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  createWorkoutProgram: async () => {
    const token = await authStorage.getToken();

    return request<{
      id: number;
      goal: string;
      duration_weeks: number;
      days_per_week: number;
      weeks: any[];
    }>("/workout_programs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({}),
    });
  },


  getWorkoutProgram: async (id: string) => {
    const token = await authStorage.getToken();

    return request(`/workout_programs/${id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  getLatestWorkoutProgram: async () => {
    const token = await authStorage.getToken();
    return request<any>("/workout_programs/latest", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },


};