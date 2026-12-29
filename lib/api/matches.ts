import { apiClient } from './client';

export interface MatchedCandidate {
  _id: string;
  candidate: {
    _id: string;
    email: string;
    role: string;
    profile: {
      _id: string;
      first_name?: string;
      last_name?: string;
      bio?: string;
      location?: string;
      skills?: string[];
      experience_level?: string;
      job_category?: string;
      employment_status?: string;
      profile_image_url?: string;
      voice_intro_url?: string;
      phone?: string;
    };
  };
  job: {
    _id: string;
    title: string;
    location: string;
    job_type: string;
    experience_level: string;
    description: string;
    required_skills?: string[];
    salary_min?: number;
    salary_max?: number;
  };
  match: {
    _id: string;
    match_type: string;
    status: string;
    created_at: string;
  };
  created_at: string;
}

export interface MatchesResponse {
  matchedCandidates: MatchedCandidate[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export type AdminMatchStatus = "all" | "pending_questions" | "active" | "next_stage" | "rejected";

export interface AdminMatchUser {
  _id: string;
  email: string;
  role?: string;
  profile?: {
    first_name?: string;
    last_name?: string;
    business_name?: string;
    company_name?: string;
    industry?: string;
    profile_image_url?: string;
    bio?: string;
    phone?: string;
    location?: string;
    skills?: string[];
    experience_level?: string;
    employment_status?: string;
    website_url?: string;
  };
}

export interface AdminMatchJob {
  _id: string;
  title: string;
  location?: string;
  job_type?: string;
  experience_level?: string;
  description?: string;
  required_skills?: string[];
  salary_min?: number;
  salary_max?: number;
  employer_id?: AdminMatchUser | string;
}

export interface AdminMatch {
  _id: string;
  id?: string;
  candidate?: AdminMatchUser;
  job_seeker_id?: AdminMatchUser | string;
  candidate_id?: AdminMatchUser | string;
  employer?: AdminMatchUser;
  employer_id?: AdminMatchUser | string;
  job?: AdminMatchJob;
  job_id?: AdminMatchJob | string;
  status: "pending_questions" | "active" | "next_stage" | "rejected" | string;
  score?: number;
  match_score?: number;
  match_type?: string;
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
  updatedAt?: string;
}

export interface AdminMatchesResponse {
  matches: AdminMatch[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export const matchesApi = {
  // Get all matched candidates for the employer
  getMatchedCandidates: async (page: number = 1, limit: number = 20): Promise<MatchesResponse> => {
    const response = await apiClient.get('/matches/matched-candidates', {
      params: { page, limit }
    });
    return response.data;
  },

  // Admin - Get All Matches
  getAdminAllMatches: async (
    status: AdminMatchStatus | string = "all",
    page: number = 1,
    limit: number = 20
  ): Promise<AdminMatchesResponse> => {
    const params: Record<string, any> = { page, limit };
    if (status && status !== "all") {
      params.status = status;
    }
    const response = await apiClient.get('/matches/admin/all', { params });
    
    // Normalize data shape to account for variations across API returns
    const raw = response.data;
    let matches: AdminMatch[] = [];
    if (Array.isArray(raw)) {
      matches = raw;
    } else if (Array.isArray(raw.matches)) {
      matches = raw.matches;
    } else if (Array.isArray(raw.data)) {
      matches = raw.data;
    } else if (Array.isArray(raw.results)) {
      matches = raw.results;
    }

    const pagination = raw.pagination || {
      page: raw.page || page,
      limit: raw.limit || limit,
      total: raw.total ?? matches.length,
      pages: raw.pages || Math.ceil((raw.total ?? matches.length) / limit) || 1,
    };

    return { matches, pagination };
  },

  // Get Match Details
  getMatchDetails: async (matchId: string): Promise<AdminMatch> => {
    const response = await apiClient.get(`/matches/${matchId}`);
    return response.data?.match || response.data;
  },

  // Unmatch / Remove a match
  unmatch: async (matchId: string): Promise<{ message: string }> => {
    const response = await apiClient.delete(`/matches/${matchId}`);
    return response.data;
  }
};

