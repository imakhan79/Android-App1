
export enum ProjectStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  WARMUP = 'WARMUP',
  EXPLORING = 'EXPLORING',
  PRIORITIZING = 'PRIORITIZING',
  EXECUTING = 'EXECUTING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface Activity {
  id: string;
  name: string;
  isFragment: boolean;
  components: string[];
  risky: boolean;
  type: 'gesture' | 'lazy-list' | 'popup' | 'context-aware' | 'standard';
  discovery: 'static' | 'dynamic';
}

export interface RLStep {
  state_hash: string;
  action: {
    type: string;
    target?: string;
    params?: any;
  };
  reward: number;
  terminal: boolean;
  screenshot?: string;
  hierarchy_excerpt?: string;
}

export interface TestCase {
  id: string;
  steps: RLStep[];
  metrics: {
    coverage: number;      // w1
    fault_likelihood: number; // w2 (RL risk)
    novelty: number;       // w3
    time_cost: number;     // w4 (seconds)
  };
  fitness?: number;
  rank?: number;
}

export interface ExperimentConfig {
  budget: {
    episodes: number;
    steps_per_episode: number;
    time_limit_mins: number;
  };
  rl_hyperparams: {
    learning_rate: number;
    epsilon: number;
    gamma: number;
  };
  reward_weights: {
    new_state: number;
    risky_component: number;
    crash: number;
    repeat_penalty: number;
  };
  ga_params: {
    pop_size: number;
    mutation_rate: number;
    weights: [number, number, number, number]; // w1, w2, w3, w4
  };
}
