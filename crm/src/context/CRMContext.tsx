"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  Activity, AutomationRule, Company, Contact, Deal, Lead, LeadStatus, Organization,
  Pipeline, PlanTier, Task, User,
} from "@/types";
import { apiRequest, clearSessionTokens, hasSessionToken, saveSessionTokens } from "@/lib/api";

type SessionStatus = "loading" | "unauthenticated" | "authenticated";

interface SessionPayload {
  accessToken: string;
  refreshToken: string;
}

interface ProfilePayload {
  user: User;
  organization: Organization;
}

interface CRMContextType {
  sessionStatus: SessionStatus;
  authError: string;
  apiError: string;
  clearApiError: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string; organizationName: string; currency: string }) => Promise<void>;
  logout: () => void;
  currentOrg: Organization;
  currentUser: User;
  organizations: Organization[];
  users: User[];
  setCurrentOrgId: (orgId: string) => void;
  setCurrentUserId: (userId: string) => void;
  updateOrgPlan: (plan: PlanTier) => Promise<boolean>;
  updateOrganization: (settings: { name: string; currency: string; currencySymbol: string }) => Promise<boolean>;
  inviteUser: (user: { name: string; email: string; password: string; role: User["role"] }) => Promise<void>;
  sendCommunication: (message: { channel: "EMAIL" | "WHATSAPP" | "CALL"; recipient: string; subject: string; body: string; entityType: "LEAD" | "CONTACT"; entityId: string; entityName: string }) => Promise<void>;
  currentPipeline: Pipeline;
  pipelines: Pipeline[];
  leads: Lead[];
  addLead: (lead: Omit<Lead, "id" | "organizationId" | "createdAt">) => void;
  updateLead: (id: string, lead: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  deals: Deal[];
  addDeal: (deal: Omit<Deal, "id" | "organizationId" | "createdAt" | "updatedAt">) => void;
  updateDeal: (id: string, deal: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;
  moveDealToStage: (dealId: string, stageId: string) => void;
  contacts: Contact[];
  companies: Company[];
  addContact: (contact: Omit<Contact, "id" | "organizationId" | "createdAt" | "totalDealsValue">) => void;
  updateContact: (id: string, contact: Partial<Contact>) => void;
  deleteContact: (id: string) => void;
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "organizationId" | "createdAt">) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
  activities: Activity[];
  logActivity: (activity: Omit<Activity, "id" | "organizationId" | "createdAt" | "performedById" | "performedByName">) => void;
  automations: AutomationRule[];
  toggleAutomation: (id: string) => void;
  addAutomation: (rule: Omit<AutomationRule, "id" | "organizationId" | "createdAt" | "executionCount">) => void;
}

const emptyOrg = {} as Organization;
const emptyUser = {} as User;
const emptyPipeline = { stages: [] } as unknown as Pipeline;
const CRMContext = createContext<CRMContextType | undefined>(undefined);

function idOf(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "id" in value) return String((value as { id: unknown }).id);
  return "";
}

function mapAssigned<T extends { assignedToId?: unknown }>(items: T[]): T[] {
  return items.map(item => ({ ...item, assignedToId: idOf(item.assignedToId) }));
}

function mapUsers(items: User[]): User[] {
  return items.map(user => ({ ...user, avatar: user.avatar || "" }));
}

export function CRMProvider({ children }: { children: React.ReactNode }) {
  const [sessionStatus, setSessionStatus] = useState<SessionStatus>("loading");
  const [authError, setAuthError] = useState("");
  const [apiError, setApiError] = useState("");
  const [currentOrg, setCurrentOrg] = useState<Organization>(emptyOrg);
  const [currentUser, setCurrentUser] = useState<User>(emptyUser);
  const [users, setUsers] = useState<User[]>([]);
  const [pipelines, setPipelines] = useState<Pipeline[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [automations, setAutomations] = useState<AutomationRule[]>([]);

  const loadCollections = useCallback(async () => {
    const [team, pipelineData, leadData, dealData, contactData, companyData, taskData, activityData, automationData] = await Promise.all([
      apiRequest<User[]>("/users/team"),
      apiRequest<Pipeline[]>("/pipelines"),
      apiRequest<Lead[]>("/leads?limit=1000"),
      apiRequest<Deal[]>("/deals"),
      apiRequest<Contact[]>("/contacts"),
      apiRequest<Company[]>("/companies"),
      apiRequest<Task[]>("/tasks"),
      apiRequest<Activity[]>("/activities?limit=100"),
      apiRequest<AutomationRule[]>("/automations"),
    ]);
    setUsers(mapUsers(team));
    setPipelines(pipelineData);
    setLeads(mapAssigned(leadData));
    setDeals(mapAssigned(dealData));
    setContacts(contactData);
    setCompanies(companyData);
    setTasks(mapAssigned(taskData));
    setActivities(activityData.map(activity => ({
      ...activity,
      performedById: idOf(activity.performedById),
    })));
    setAutomations(automationData);
  }, []);

  const loadSession = useCallback(async () => {
    const profile = await apiRequest<ProfilePayload>("/auth/me");
    setCurrentUser({ ...profile.user, avatar: profile.user.avatar || "" });
    setCurrentOrg(profile.organization);
    await loadCollections();
    setSessionStatus("authenticated");
  }, [loadCollections]);

  useEffect(() => {
    let active = true;
    const handleExpired = () => {
      clearSessionTokens();
      setSessionStatus("unauthenticated");
      setAuthError("Your session expired. Please sign in again.");
    };
    window.addEventListener("nexus-crm-session-expired", handleExpired);
    if (!hasSessionToken()) {
      setSessionStatus("unauthenticated");
    } else {
      loadSession().catch((error: unknown) => {
        if (!active) return;
        clearSessionTokens();
        setSessionStatus("unauthenticated");
        setAuthError(error instanceof Error ? error.message : "Could not restore your session.");
      });
    }
    return () => {
      active = false;
      window.removeEventListener("nexus-crm-session-expired", handleExpired);
    };
  }, [loadSession]);

  const establishSession = async (request: Promise<SessionPayload>) => {
    setAuthError("");
    setSessionStatus("loading");
    try {
      const tokens = await request;
      saveSessionTokens(tokens.accessToken, tokens.refreshToken);
      await loadSession();
    } catch (error) {
      clearSessionTokens();
      setSessionStatus("unauthenticated");
      setAuthError(error instanceof Error ? error.message : "Unable to sign in.");
      throw error;
    }
  };

  const login = (email: string, password: string) => establishSession(
    apiRequest<SessionPayload>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) })
  );

  const register = (data: { name: string; email: string; password: string; organizationName: string; currency: string }) => establishSession(
    apiRequest<SessionPayload>("/auth/register", { method: "POST", body: JSON.stringify(data) })
  );

  const logout = () => {
    clearSessionTokens();
    setCurrentOrg(emptyOrg);
    setCurrentUser(emptyUser);
    setUsers([]);
    setPipelines([]);
    setLeads([]);
    setDeals([]);
    setContacts([]);
    setCompanies([]);
    setTasks([]);
    setActivities([]);
    setAutomations([]);
    setApiError("");
    setAuthError("");
    setSessionStatus("unauthenticated");
  };

  const refreshAfterMutation = async (path: string, method: string, body?: unknown): Promise<boolean> => {
    setApiError("");
    try {
      await apiRequest(path, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
      await loadSession();
      return true;
    } catch (error) {
      setApiError(error instanceof Error ? error.message : "The change could not be saved.");
      return false;
    }
  };

  const updateOrgPlan = (plan: PlanTier) => refreshAfterMutation("/organizations/settings", "PATCH", { plan });
  const updateOrganization = (settings: { name: string; currency: string; currencySymbol: string }) =>
    refreshAfterMutation("/organizations/settings", "PATCH", settings);
  const inviteUser = async (user: { name: string; email: string; password: string; role: User["role"] }) => {
    await apiRequest("/users/invite", { method: "POST", body: JSON.stringify(user) });
    await loadSession();
  };
  const sendCommunication: CRMContextType["sendCommunication"] = async message => {
    setApiError("");
    try {
      await apiRequest("/communications/send", { method: "POST", body: JSON.stringify(message) });
      await loadSession();
    } catch (error) {
      setApiError(error instanceof Error ? error.message : "The communication could not be recorded.");
      throw error;
    }
  };
  const addLead = (lead: Omit<Lead, "id" | "organizationId" | "createdAt">) => { void refreshAfterMutation("/leads", "POST", lead); };
  const updateLead = (id: string, lead: Partial<Lead>) => { void refreshAfterMutation(`/leads/${id}`, "PATCH", lead); };
  const deleteLead = (id: string) => { void refreshAfterMutation(`/leads/${id}`, "DELETE"); };
  const updateLeadStatus = (id: string, status: LeadStatus) => { void refreshAfterMutation(`/leads/${id}/status`, "PATCH", { status }); };
  const addDeal = (deal: Omit<Deal, "id" | "organizationId" | "createdAt" | "updatedAt">) => { void refreshAfterMutation("/deals", "POST", deal); };
  const updateDeal = (id: string, deal: Partial<Deal>) => { void refreshAfterMutation(`/deals/${id}`, "PATCH", deal); };
  const deleteDeal = (id: string) => { void refreshAfterMutation(`/deals/${id}`, "DELETE"); };
  const moveDealToStage = (dealId: string, stageId: string) => { void refreshAfterMutation(`/deals/${dealId}/stage`, "POST", { stageId }); };
  const addContact = (contact: Omit<Contact, "id" | "organizationId" | "createdAt" | "totalDealsValue">) => { void refreshAfterMutation("/contacts", "POST", contact); };
  const updateContact = (id: string, contact: Partial<Contact>) => { void refreshAfterMutation(`/contacts/${id}`, "PATCH", contact); };
  const deleteContact = (id: string) => { void refreshAfterMutation(`/contacts/${id}`, "DELETE"); };
  const addTask = (task: Omit<Task, "id" | "organizationId" | "createdAt">) => { void refreshAfterMutation("/tasks", "POST", task); };
  const updateTask = (id: string, task: Partial<Task>) => { void refreshAfterMutation(`/tasks/${id}`, "PATCH", task); };
  const deleteTask = (id: string) => { void refreshAfterMutation(`/tasks/${id}`, "DELETE"); };
  const toggleTaskStatus = (id: string) => { void refreshAfterMutation(`/tasks/${id}/toggle`, "PATCH"); };
  const logActivity = (activity: Omit<Activity, "id" | "organizationId" | "createdAt" | "performedById" | "performedByName">) => {
    void refreshAfterMutation("/activities/log", "POST", activity);
  };
  const toggleAutomation = (id: string) => { void refreshAfterMutation(`/automations/${id}/toggle`, "PATCH"); };
  const addAutomation = (rule: Omit<AutomationRule, "id" | "organizationId" | "createdAt" | "executionCount">) => {
    void refreshAfterMutation("/automations", "POST", rule);
  };

  const currentPipeline = pipelines.find(pipeline => pipeline.isDefault) || pipelines[0] || emptyPipeline;
  const contextValue: CRMContextType = {
    sessionStatus, authError, apiError, clearApiError: () => setApiError(""),
    login, register, logout, currentOrg, currentUser,
    organizations: currentOrg.id ? [currentOrg] : [], users,
    setCurrentOrgId: () => undefined, setCurrentUserId: () => undefined, updateOrgPlan, updateOrganization, inviteUser, sendCommunication,
    currentPipeline, pipelines, leads, addLead, updateLead, deleteLead, updateLeadStatus,
    deals, addDeal, updateDeal, deleteDeal, moveDealToStage,
    contacts, companies, addContact, updateContact, deleteContact,
    tasks, addTask, updateTask, deleteTask, toggleTaskStatus,
    activities, logActivity, automations, toggleAutomation, addAutomation,
  };

  return <CRMContext.Provider value={contextValue}>{children}</CRMContext.Provider>;
}

export function useCRM() {
  const context = useContext(CRMContext);
  if (!context) throw new Error("useCRM must be used within a CRMProvider");
  return context;
}