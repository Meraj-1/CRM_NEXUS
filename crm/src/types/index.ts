export type PlanTier = 'FREE' | 'STARTER' | 'PRO' | 'ENTERPRISE';

export type UserRole = 'OWNER' | 'ADMIN' | 'MANAGER' | 'SALES_REP';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  organizationId: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  plan: PlanTier;
  currency: string; // "INR" | "USD" | "EUR"
  currencySymbol: string;
  createdAt: string;
  maxUsers: number;
  maxLeads: number;
}

export type LeadStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'PROPOSAL_SENT' | 'WON' | 'LOST' | 'JUNK';

export type LeadSource = 
  | 'WEBSITE' 
  | 'META_ADS' 
  | 'GOOGLE_ADS' 
  | 'LINKEDIN' 
  | 'REFERRAL' 
  | 'COLD_OUTREACH' 
  | 'WHATSAPP' 
  | 'OTHER';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface Lead {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  title?: string;
  status: LeadStatus;
  source: LeadSource;
  priority: Priority;
  estimatedValue: number;
  assignedToId: string;
  tags: string[];
  notes?: string;
  customFields?: Record<string, string | number | boolean>;
  createdAt: string;
  lastContactedAt?: string;
}

export interface DealStage {
  id: string;
  pipelineId: string;
  name: string;
  order: number;
  color: string;
  probability: number; // 0 - 100%
}

export interface Pipeline {
  id: string;
  organizationId: string;
  name: string;
  isDefault: boolean;
  stages: DealStage[];
}

export interface Deal {
  id: string;
  organizationId: string;
  pipelineId: string;
  stageId: string;
  title: string;
  value: number;
  currency: string;
  contactId?: string;
  contactName: string;
  companyName: string;
  assignedToId: string;
  priority: Priority;
  expectedCloseDate: string;
  probability: number;
  tags: string[];
  lossReason?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  companyId?: string;
  designation: string;
  leadSource?: LeadSource;
  totalDealsValue: number;
  avatar?: string;
  location?: string;
  createdAt: string;
}

export interface Company {
  id: string;
  organizationId: string;
  name: string;
  industry: string;
  website: string;
  size: string; // '1-10', '11-50', '51-200', '201+'
  annualRevenue?: number;
  phone?: string;
  email?: string;
  address?: string;
  createdAt: string;
}

export type ActivityType = 'CALL' | 'EMAIL' | 'MEETING' | 'NOTE' | 'WHATSAPP' | 'STAGE_CHANGE' | 'TASK_DONE' | 'LEAD_CREATED' | 'DEAL_CREATED';

export interface Activity {
  id: string;
  organizationId: string;
  type: ActivityType;
  title: string;
  description: string;
  entityType: 'LEAD' | 'DEAL' | 'CONTACT' | 'COMPANY';
  entityId: string;
  entityName: string;
  performedById: string;
  performedByName: string;
  createdAt: string;
}

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface Task {
  id: string;
  organizationId: string;
  title: string;
  description?: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
  assignedToId: string;
  relatedToType?: 'LEAD' | 'DEAL' | 'CONTACT' | 'COMPANY';
  relatedToId?: string;
  relatedToName?: string;
  createdAt: string;
}

export type TriggerType = 
  | 'LEAD_CREATED' 
  | 'LEAD_STATUS_CHANGED' 
  | 'DEAL_STAGE_CHANGED' 
  | 'DEAL_WON' 
  | 'HIGH_VALUE_DEAL';

export type ActionType = 
  | 'SEND_EMAIL' 
  | 'SEND_WHATSAPP' 
  | 'CREATE_TASK' 
  | 'ASSIGN_USER' 
  | 'NOTIFY_TEAM';

export interface AutomationRule {
  id: string;
  organizationId: string;
  name: string;
  description: string;
  trigger: TriggerType;
  triggerCondition?: string;
  action: ActionType;
  actionPayload: string;
  isActive: boolean;
  executionCount: number;
  lastExecutedAt?: string;
  createdAt: string;
}
