import { getServerSupabase } from "@/lib/supabase/server";
import type {
  Achievement,
  Activity,
  ContactMessage,
  Education,
  Hobby,
  Metric,
  Project,
  SiteSettings,
  SkillCategory,
} from "@/types/content";

// All fetchers use the service-role server client and fail soft (empty data)
// so the site still renders if the database is unreachable.

async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return fallback;
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();
    if (error) throw error;
    return (data as SiteSettings) ?? null;
  }, null);
}

export async function getProjects(): Promise<Project[]> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("order", { ascending: true });
    if (error) throw error;
    return (data as Project[]) ?? [];
  }, []);
}

export async function getProjectsPaginated({
  page = 1,
  size = 15,
  q = "",
  client = "all",
}: {
  page?: number;
  size?: number;
  q?: string;
  client?: string;
}): Promise<{ projects: Project[]; total: number }> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const from = (page - 1) * size;
    const to = from + size - 1;

    let query = supabase
      .from("projects")
      .select("*", { count: "exact" })
      .order("order", { ascending: true });

    if (client && client !== "all") {
      query = query.eq("client", client);
    }

    const term = q.trim();
    if (term) {
      const like = `%${term}%`;
      query = query.or(`name.ilike.${like},short_details.ilike.${like}`);
    }

    const { data, error, count } = await query.range(from, to);
    if (error) throw error;
    return { projects: (data as Project[]) ?? [], total: count ?? 0 };
  }, { projects: [], total: 0 });
}

export async function getProjectById(id: string): Promise<Project | null> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    return (data as Project) ?? null;
  }, null);
}

export async function getAchievements(): Promise<Achievement[]> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("achievements")
      .select("*")
      .order("order", { ascending: true });
    if (error) throw error;
    return (data as Achievement[]) ?? [];
  }, []);
}

export async function getAchievementsPaginated({
  page = 1,
  size = 15,
  q = "",
  awardRank = "all",
}: {
  page?: number;
  size?: number;
  q?: string;
  awardRank?: string;
}): Promise<{ achievements: Achievement[]; total: number }> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const from = (page - 1) * size;
    const to = from + size - 1;

    let query = supabase
      .from("achievements")
      .select("*", { count: "exact" })
      .order("order", { ascending: true });

    if (awardRank && awardRank !== "all") {
      query = query.eq("award_rank", awardRank);
    }

    const term = q.trim();
    if (term) {
      const like = `%${term}%`;
      query = query.or(`title.ilike.${like},award.ilike.${like}`);
    }

    const { data, error, count } = await query.range(from, to);
    if (error) throw error;
    return { achievements: (data as Achievement[]) ?? [], total: count ?? 0 };
  }, { achievements: [], total: 0 });
}

export async function getActivities(): Promise<Activity[]> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("activities")
      .select("*")
      .order("order", { ascending: true });
    if (error) throw error;
    return (data as Activity[]) ?? [];
  }, []);
}

export async function getActivitiesPaginated({
  page = 1,
  size = 15,
  q = "",
  status = "all",
}: {
  page?: number;
  size?: number;
  q?: string;
  status?: string;
}): Promise<{ activities: Activity[]; total: number }> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const from = (page - 1) * size;
    const to = from + size - 1;

    let query = supabase
      .from("activities")
      .select("*", { count: "exact" })
      .order("order", { ascending: true });

    if (status === "active") query = query.eq("active", true);
    else if (status === "inactive") query = query.eq("active", false);

    const term = q.trim();
    if (term) {
      const like = `%${term}%`;
      query = query.or(`title.ilike.${like},organization.ilike.${like}`);
    }

    const { data, error, count } = await query.range(from, to);
    if (error) throw error;
    return { activities: (data as Activity[]) ?? [], total: count ?? 0 };
  }, { activities: [], total: 0 });
}

export async function getEducation(): Promise<Education[]> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("education")
      .select("*")
      .order("order", { ascending: true });
    if (error) throw error;
    return (data as Education[]) ?? [];
  }, []);
}

export async function getEducationPaginated({
  page = 1,
  size = 15,
  q = "",
  status = "all",
}: {
  page?: number;
  size?: number;
  q?: string;
  status?: string;
}): Promise<{ education: Education[]; total: number }> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const from = (page - 1) * size;
    const to = from + size - 1;

    let query = supabase
      .from("education")
      .select("*", { count: "exact" })
      .order("order", { ascending: true });

    if (status === "current") query = query.eq("status", "current");
    else if (status === "completed") query = query.eq("status", "completed");

    const term = q.trim();
    if (term) {
      const like = `%${term}%`;
      query = query.or(`degree.ilike.${like},institution.ilike.${like}`);
    }

    const { data, error, count } = await query.range(from, to);
    if (error) throw error;
    return { education: (data as Education[]) ?? [], total: count ?? 0 };
  }, { education: [], total: 0 });
}

export async function getSkills(): Promise<SkillCategory[]> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .order("order", { ascending: true });
    if (error) throw error;
    return (data as SkillCategory[]) ?? [];
  }, []);
}

export async function getSkillsPaginated({
  page = 1,
  size = 15,
  q = "",
}: {
  page?: number;
  size?: number;
  q?: string;
}): Promise<{ skills: SkillCategory[]; total: number }> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const from = (page - 1) * size;
    const to = from + size - 1;

    let query = supabase
      .from("skills")
      .select("*", { count: "exact" })
      .order("order", { ascending: true });

    const term = q.trim();
    if (term) {
      const like = `%${term}%`;
      query = query.ilike("category", like);
    }

    const { data, error, count } = await query.range(from, to);
    if (error) throw error;
    return { skills: (data as SkillCategory[]) ?? [], total: count ?? 0 };
  }, { skills: [], total: 0 });
}

export async function getHobbies(): Promise<Hobby[]> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("hobbies")
      .select("*")
      .order("order", { ascending: true });
    if (error) throw error;
    return (data as Hobby[]) ?? [];
  }, []);
}

export async function getHobbiesPaginated({
  page = 1,
  size = 15,
  q = "",
}: {
  page?: number;
  size?: number;
  q?: string;
}): Promise<{ hobbies: Hobby[]; total: number }> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const from = (page - 1) * size;
    const to = from + size - 1;

    let query = supabase
      .from("hobbies")
      .select("*", { count: "exact" })
      .order("order", { ascending: true });

    const term = q.trim();
    if (term) {
      const like = `%${term}%`;
      query = query.ilike("title", like);
    }

    const { data, error, count } = await query.range(from, to);
    if (error) throw error;
    return { hobbies: (data as Hobby[]) ?? [], total: count ?? 0 };
  }, { hobbies: [], total: 0 });
}

export async function getMetrics(): Promise<Metric[]> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("metrics")
      .select("*")
      .order("order", { ascending: true });
    if (error) throw error;
    return (data as Metric[]) ?? [];
  }, []);
}

export async function getResumeUrl(): Promise<string | null> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("resume")
      .select("resume_url")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) throw error;
    return (data as { resume_url?: string } | null)?.resume_url ?? null;
  }, null);
}

export async function getMetricsPaginated({
  page = 1,
  size = 15,
  q = "",
  featured = "all",
}: {
  page?: number;
  size?: number;
  q?: string;
  featured?: string;
}): Promise<{ metrics: Metric[]; total: number }> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const from = (page - 1) * size;
    const to = from + size - 1;

    let query = supabase
      .from("metrics")
      .select("*", { count: "exact" })
      .order("order", { ascending: true });

    if (featured === "featured") query = query.eq("featured", true);

    const term = q.trim();
    if (term) {
      const like = `%${term}%`;
      query = query.ilike("label", like);
    }

    const { data, error, count } = await query.range(from, to);
    if (error) throw error;
    return { metrics: (data as Metric[]) ?? [], total: count ?? 0 };
  }, { metrics: [], total: 0 });
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  const supabase = getServerSupabase();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[data] contact messages fetch failed:", error);
    return [];
  }
  return (data as ContactMessage[]) ?? [];
}

export async function getSystemActivities(limit = 10): Promise<Record<string, unknown>[]> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("system_activities")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return (data as Record<string, unknown>[]) ?? [];
  }, []);
}

export async function getSystemActivitiesPaginated({
  page = 1,
  size = 15,
  q = "",
  type = "all",
  status = "all",
}: {
  page?: number;
  size?: number;
  q?: string;
  type?: string;
  status?: string;
}): Promise<{ activities: Record<string, unknown>[]; total: number }> {
  return safeQuery(async () => {
    const supabase = getServerSupabase();
    const from = (page - 1) * size;
    const to = from + size - 1;

    let query = supabase
      .from("system_activities")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false });

    if (type && type !== "all") {
      if (type === "login") {
        query = query.or("type.eq.login_success,type.eq.login_failed");
      } else if (type === "writes") {
        query = query.in("type", ["create", "update", "delete", "upload", "settings_update"]);
      } else if (type === "security") {
        query = query.or("type.eq.login_success,type.eq.login_failed,type.eq.password_reset_request,type.eq.password_reset_success");
      } else {
        query = query.eq("type", type);
      }
    }

    if (status && status !== "all") {
      query = query.eq("status", status);
    }

    const term = q.trim();
    if (term) {
      const like = `%${term}%`;
      query = query.or(`action.ilike.${like},ip_address.ilike.${like},user_email.ilike.${like},browser.ilike.${like},os.ilike.${like},entity.ilike.${like}`);
    }

    const { data, error, count } = await query.range(from, to);
    if (error) throw error;
    return { activities: (data as Record<string, unknown>[]) ?? [], total: count ?? 0 };
  }, { activities: [], total: 0 });
}


