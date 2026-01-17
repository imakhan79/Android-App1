
import React from 'react';
import { LayoutDashboard, ShieldCheck, Cpu, GitBranch, FileBarChart, GraduationCap, Settings, FolderKanban } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { label: 'Projects', icon: <FolderKanban size={20} />, path: '/projects' },
  { label: 'Learning Mode', icon: <GraduationCap size={20} />, path: '/learning' },
];

export const PIPELINE_STEPS = [
  { id: 'static', label: 'Static Analysis', icon: <ShieldCheck size={20} /> },
  { id: 'rl', label: 'RL Exploration', icon: <Cpu size={20} /> },
  { id: 'ga', label: 'GA Prioritization', icon: <GitBranch size={20} /> },
  { id: 'report', label: 'Final Report', icon: <FileBarChart size={20} /> },
];

export const DEFAULT_REWARDS = {
  newState: 5,
  riskyComponent: 3,
  crash: 10,
  repeatPenalty: -2
};

export const DEFAULT_GA_CONFIG = {
  w1: 0.4,
  w2: 0.3,
  w3: 0.2,
  w4: 0.1,
  populationSize: 50,
  generations: 100
};
