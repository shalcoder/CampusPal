-- Campus Pal Database Schema (Fixed for PostgreSQL)

-- === USERS ===
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- === USER PREFERENCES ===
CREATE TABLE IF NOT EXISTS user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(255) REFERENCES users(user_id) ON DELETE CASCADE,
    dietary_restrictions JSONB DEFAULT '[]'::jsonb,
    interests JSONB DEFAULT '[]'::jsonb,
    accessibility_needs JSONB DEFAULT '[]'::jsonb,
    preferred_cuisines JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id)
);

-- === USER CONSTRAINTS ===
CREATE TABLE IF NOT EXISTS user_constraints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(255) REFERENCES users(user_id) ON DELETE CASCADE,
    max_budget DECIMAL(10, 2),
    max_time_minutes INTEGER,
    max_distance_km DECIMAL(6, 2),
    must_be_open_now BOOLEAN DEFAULT TRUE,
    min_rating DECIMAL(2, 1),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id)
);

-- === DECISIONS ===
CREATE TABLE IF NOT EXISTS decisions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    decision_id VARCHAR(255) UNIQUE NOT NULL,
    user_id VARCHAR(255) REFERENCES users(user_id) ON DELETE CASCADE,
    category VARCHAR(50) NOT NULL,
    recommendation JSONB NOT NULL,
    alternatives JSONB DEFAULT '[]'::jsonb,
    constraints_used JSONB,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- === EXPLANATIONS ===
CREATE TABLE IF NOT EXISTS explanations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    decision_id VARCHAR(255) REFERENCES decisions(decision_id) ON DELETE CASCADE,
    primary_reason TEXT NOT NULL,
    constraint_satisfaction JSONB NOT NULL,
    trade_offs JSONB DEFAULT '[]'::jsonb,
    feature_contributions JSONB NOT NULL,
    agent_trace JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(decision_id)
);

-- === FEEDBACK ===
CREATE TABLE IF NOT EXISTS feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    decision_id VARCHAR(255) REFERENCES decisions(decision_id) ON DELETE CASCADE,
    user_id VARCHAR(255) REFERENCES users(user_id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    accepted BOOLEAN NOT NULL,
    feedback_text TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- === SIGNALS ===
CREATE TABLE IF NOT EXISTS signals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    signal_type VARCHAR(50) NOT NULL,
    location_id VARCHAR(255) NOT NULL,
    signal_data JSONB NOT NULL,
    confidence DECIMAL(3, 2),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- === AUDIT LOG ===
CREATE TABLE IF NOT EXISTS audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type VARCHAR(100) NOT NULL,
    user_id VARCHAR(255),
    entity_type VARCHAR(50),
    entity_id VARCHAR(255),
    changes JSONB,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- === INDEXES ===
CREATE INDEX IF NOT EXISTS idx_users_user_id ON users(user_id);
CREATE INDEX IF NOT EXISTS idx_user_decisions ON decisions(user_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_decisions_category ON decisions(category);
CREATE INDEX IF NOT EXISTS idx_decisions_timestamp ON decisions(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_decision_feedback ON feedback(decision_id);
CREATE INDEX IF NOT EXISTS idx_location_signals ON signals(location_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_signals_type_location ON signals(signal_type, location_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_audit_user ON audit_log(user_id, timestamp DESC);

-- === UPDATED AT TRIGGER ===
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_user_preferences_updated_at BEFORE UPDATE ON user_preferences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_user_constraints_updated_at BEFORE UPDATE ON user_constraints
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- === SAMPLE DATA ===
INSERT INTO users (user_id, email) VALUES 
    ('demo_user', 'demo@campuspal.ai')
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO user_preferences (user_id, dietary_restrictions, interests, preferred_cuisines) VALUES 
    ('demo_user', '["vegetarian"]'::jsonb, '["music", "tech", "food"]'::jsonb, '["italian", "indian", "mexican"]'::jsonb)
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO user_constraints (user_id, max_budget, max_time_minutes, max_distance_km, min_rating) VALUES 
    ('demo_user', 20.00, 30, 5.0, 4.0)
ON CONFLICT (user_id) DO NOTHING;
