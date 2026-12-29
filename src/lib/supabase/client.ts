// عميل Supabase عبر واجهة Auth REST مباشرة
// يعمل بدون حزم إضافية، ويُفعّل فقط عند إعداد متغيرات البيئة

const TOKEN_KEY = "atlas_supabase_token";

export const isSupabaseConfigured = () => {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
};

function getBase() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "") || "",
    key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  };
}

function headers(includeAuth = false) {
  const { key } = getBase();
  const h: Record<string, string> = {
    apikey: key,
    "Content-Type": "application/json",
  };
  if (includeAuth && typeof window !== "undefined") {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) h.Authorization = `Bearer ${token}`;
  }
  return h;
}

export function createClient() {
  if (!isSupabaseConfigured()) return null;
  const { url } = getBase();

  return {
    auth: {
      async getUser() {
        try {
          const res = await fetch(`${url}/auth/v1/user`, { headers: headers(true) });
          if (!res.ok) return { data: { user: null }, error: null };
          const user = await res.json();
          return { data: { user }, error: null };
        } catch {
          return { data: { user: null }, error: null };
        }
      },
      async signInWithPassword({ email, password }: { email: string; password: string }) {
        try {
          const res = await fetch(`${url}/auth/v1/token?grant_type=password`, {
            method: "POST",
            headers: headers(),
            body: JSON.stringify({ email, password }),
          });
          const data = await res.json();
          if (!res.ok) return { data: { user: null }, error: data };
          if (typeof window !== "undefined" && data.access_token) {
            localStorage.setItem(TOKEN_KEY, data.access_token);
          }
          return { data: { user: data.user }, error: null };
        } catch {
          return { data: { user: null }, error: { message: "تعذر الاتصال بالخادم" } };
        }
      },
      async signUp({
        email,
        password,
        options,
      }: {
        email: string;
        password: string;
        options?: { data?: Record<string, string> };
      }) {
        try {
          const res = await fetch(`${url}/auth/v1/signup`, {
            method: "POST",
            headers: headers(),
            body: JSON.stringify({ email, password, data: options?.data || {} }),
          });
          const data = await res.json();
          if (!res.ok) return { data: { user: null }, error: data };
          if (typeof window !== "undefined" && data.access_token) {
            localStorage.setItem(TOKEN_KEY, data.access_token);
          }
          return { data: { user: data.user }, error: null };
        } catch {
          return { data: { user: null }, error: { message: "تعذر الاتصال بالخادم" } };
        }
      },
      async signOut() {
        if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
        try {
          await fetch(`${url}/auth/v1/logout`, {
            method: "POST",
            headers: headers(true),
          });
        } catch {
          // يتم تجاهل أخطاء الاتصال عند الخروج
        }
        return { error: null };
      },
    },
  };
}
