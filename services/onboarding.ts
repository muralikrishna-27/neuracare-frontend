const BASE_URL =
  process.env.EXPO_PUBLIC_BACKEND_URL ||
  "http://192.168.29.64:8080"; // ← your real PC IP

export interface OnboardingData {
  clerkId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  mobileNumber: string;
  ageGroup: string;
  preferredName?: string;
  accessibilityNeeds?: string[];
  caregiverInfo?: {
    hasCaregivers: boolean;
    caregiverName?: string;
    caregiverPhone?: string;
    caregiverRelation?: string;
  };
  healthContext?: {
    hasConditions: boolean;
    conditions?: string[];
    medications?: string[];
    allergies?: string[];
    surgeries?: string[];
  };
  permissions?: {
    cameraAccess: boolean;
    locationAccess: boolean;
    notificationsAccess: boolean;
    storageAccess: boolean;
    contactsAccess: boolean;
  };
  reminders?: {
    medicationReminders: boolean;
    appointmentReminders: boolean;
    healthCheckReminders: boolean;
    reminderTime?: string;
  };
  focusAreas?: string[];
  onboardingCompleted: boolean;
  onboardingCompletedAt?: string;
}

/**
 * Save onboarding data
 */
// Use your machine IP shown in Expo terminal

export async function saveOnboardingData(clerkId: string, data: any) {
  const response = await fetch(`${BASE_URL}/api/onboarding/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text);
  }

  return response.json();
}

/**
 * Get onboarding data
 */
export async function getOnboardingData(
  clerkId: string
): Promise<OnboardingData | null> {
  const response = await fetch(
    `${BASE_URL}/api/onboarding/${clerkId}`
  );

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error("Failed to fetch onboarding data");
  }

  return await response.json();
}

/**
 * Complete onboarding
 */
export async function completeOnboarding(
  clerkId: string
): Promise<any> {
  const response = await fetch(
    `${BASE_URL}/api/onboarding/${clerkId}/complete`,
    {
      method: "PUT",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to complete onboarding");
  }

  return await response.json();
}

/**
 * Check if onboarding completed
 */
export async function isOnboardingCompleted(
  clerkId: string
): Promise<boolean> {
  const response = await fetch(
    `${BASE_URL}/api/onboarding/${clerkId}`
  );

  if (response.status === 404) return false;

  if (!response.ok) return false;

  const data = await response.json();
  return data.onboardingCompleted === true;
}

// const BASE_URL = "http://192.168.29.64:8080"; 
// Example: http://192.168.29.64:8080

export async function updateOnboardingField(
  clerkId: string,
  field: string,
  value: any
) {
  const response = await fetch(`${BASE_URL}/api/onboarding/${field}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      clerkId,
      value,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text);
  }

  return response.json();
}