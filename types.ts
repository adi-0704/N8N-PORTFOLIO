import React from 'react';
import { LucideIcon } from 'lucide-react';

export type NodeType = 'start' | 'action' | 'end';

export interface NodeData {
  id: string;
  type: NodeType;
  label: string;
  subLabel?: string;
  icon: LucideIcon;
  x: number;
  y: number;
  content: {
    tabs: TabData[];
  };
}

export interface TabData {
  id: string; // 'overview' | 'resume' | 'code' | 'preview'
  label: string;
  content: React.ReactNode;
}

export interface Connection {
  id: string;
  source: string;
  target: string;
}

export interface ViewState {
  x: number;
  y: number;
  scale: number;
}