/**
 * API Service
 * Handles all communication with the Campus Pal backend
 */

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || '/api';

export interface RecommendationRequest {
    user_id: string;
    category: 'food' | 'event' | 'travel' | 'shopping';
    constraints: {
        max_budget?: number;
        max_time_minutes?: number;
        max_distance_km?: number;
        min_rating?: number;
    };
}

export interface DecisionResponse {
    decision_id: string;
    recommendation: any;
    alternatives: any[];
    explanation: {
        primary_reason: string;
        constraint_satisfaction: Record<string, boolean>;
        trade_offs: string[];
        feature_contributions: Record<string, number>;
    };
    timestamp: string;
}

export interface UserFeedback {
    decision_id: string;
    user_id: string;
    rating: number;
    accepted: boolean;
    feedback_text?: string;
}

class APIService {
    private baseURL = API_BASE_URL;

    async getRecommendation(request: RecommendationRequest): Promise<DecisionResponse> {
        const response = await fetch(`${this.baseURL}/recommend`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_id: request.user_id,
                category: request.category,
                constraints: {
                    user_id: request.user_id,  // Backend expects user_id in constraints
                    max_budget: request.constraints.max_budget,
                    max_time_minutes: request.constraints.max_time_minutes,
                    max_distance_km: request.constraints.max_distance_km,
                    min_rating: request.constraints.min_rating,
                    must_be_open_now: true,
                },
            }),
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Failed to get recommendation: ${response.statusText} - ${error}`);
        }

        return response.json();
    }

    async submitFeedback(feedback: UserFeedback): Promise<void> {
        const response = await fetch(`${this.baseURL}/feedback`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(feedback),
        });

        if (!response.ok) {
            throw new Error(`Failed to submit feedback: ${response.statusText}`);
        }
    }

    async getHealthStatus() {
        const response = await fetch(`${this.baseURL}/health`);
        if (!response.ok) {
            throw new Error('Backend not available');
        }
        return response.json();
    }
}

export const apiService = new APIService();
