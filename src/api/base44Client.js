const APP_ID = import.meta.env.VITE_BASE44_APP_ID || "6925b94089d6584be9d7465c";
const ENTITY = "SurveyResponse";

const API_URL = `https://app.base44.com/api/apps/${APP_ID}/entities/${ENTITY}`;

const API_KEY = import.meta.env.VITE_BASE44_API_KEY; // Load from environment variables

export const base44 = {
  // CREATE a new SurveyResponse entity
  async create(payload) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "api_key": API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      console.error("Base44 CREATE error:", await res.text());
      throw new Error("Failed to create SurveyResponse");
    }

    return res.json();
  },

  // FETCH all SurveyResponse entries
  async getAll() {
    const res = await fetch(API_URL, {
      headers: {
        "api_key": API_KEY,
        "Content-Type": "application/json",
      },
    });

    return res.json();
  },

  // UPDATE a SurveyResponse entry by ID
  async update(id, updateData) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "api_key": API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
    });

    return res.json();
  },
};
