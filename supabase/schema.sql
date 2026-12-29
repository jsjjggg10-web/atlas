-- ============================================================
-- مخطط قاعدة بيانات منصة أطلس التعليمية
-- يُنفّذ في محرر الاستعلامات داخل مشروع Supabase
-- ============================================================

-- ملفات تعريف المستخدمين (مرتبطة بمصادقة Supabase)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('student', 'teacher', 'admin')) default 'student',
  title text,
  bio text,
  avatar_url text,
  created_at timestamptz not null default now()
);

-- التخصصات
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  icon text,
  created_at timestamptz not null default now()
);

-- الدورات
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  instructor_id uuid not null references public.profiles(id) on delete cascade,
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  description text,
  level text check (level in ('مبتدئ', 'متوسط', 'متقدم')) default 'مبتدئ',
  price numeric(10, 2) not null default 0,
  old_price numeric(10, 2),
  cover_url text,
  status text not null check (status in ('draft', 'pending', 'published', 'rejected')) default 'pending',
  created_at timestamptz not null default now()
);

-- الدروس والمواد
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  content_type text not null check (content_type in ('video', 'pdf', 'quiz', 'live')),
  video_url text,
  file_url text,
  duration_minutes integer default 0,
  is_free boolean not null default false,
  order_index integer not null default 0,
  created_at timestamptz not null default now()
);

-- الاشتراكات
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  progress integer not null default 0 check (progress between 0 and 100),
  completed boolean not null default false,
  enrolled_at timestamptz not null default now(),
  unique (student_id, course_id)
);

-- تقدم الدروس
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique (student_id, lesson_id)
);

-- الاختبارات والواجبات
create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text,
  due_at timestamptz,
  created_at timestamptz not null default now()
);

-- تسليم الواجبات وتقييمها
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  answer_text text,
  file_url text,
  grade numeric(5, 2),
  feedback text,
  submitted_at timestamptz not null default now()
);

-- الحصص المباشرة
create table if not exists public.live_sessions (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  starts_at timestamptz not null,
  meeting_url text,
  created_at timestamptz not null default now()
);

-- المدفوعات والاشتراكات المالية
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  amount numeric(10, 2) not null,
  method text,
  status text not null check (status in ('pending', 'completed', 'refunded', 'failed')) default 'pending',
  created_at timestamptz not null default now()
);

-- الشهادات
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  issued_at timestamptz not null default now(),
  certificate_number text unique not null,
  unique (student_id, course_id)
);

-- آراء الطلاب
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique (student_id, course_id)
);

-- رسائل التواصل
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

-- ============================================================
-- سياسات الأمان على مستوى الصفوف (RLS)
-- ============================================================
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;
alter table public.live_sessions enable row level security;
alter table public.payments enable row level security;
alter table public.certificates enable row level security;
alter table public.reviews enable row level security;
alter table public.contact_messages enable row level security;

-- دالة مساعدة للتحقق من صلاحية المدير
create or replace function public.is_admin()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.is_teacher()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('teacher', 'admin')
  );
$$;

-- الملفات الشخصية
create policy "الجميع يمكنه قراءة الملفات العامة" on public.profiles for select using (true);
create policy "المستخدم يحدّث ملفه" on public.profiles for update using (auth.uid() = id);
create policy "المدير يدير الملفات" on public.profiles for all using (public.is_admin());

-- التخصصات
create policy "قراءة التخصصات للجميع" on public.categories for select using (true);
create policy "المدير يدير التخصصات" on public.categories for all using (public.is_admin());

-- الدورات
create policy "قراءة الدورات المنشورة" on public.courses for select
  using (status = 'published' or instructor_id = auth.uid() or public.is_admin());
create policy "المعلم ينشئ دورة" on public.courses for insert with check (public.is_teacher() and instructor_id = auth.uid());
create policy "المعلم يحدّث دوراته" on public.courses for update using (instructor_id = auth.uid() or public.is_admin());
create policy "المدير يحذف الدورات" on public.courses for delete using (public.is_admin());

-- الدروس
create policy "قراءة الدروس" on public.lessons for select using (
  exists (select 1 from public.courses c where c.id = course_id and (c.status = 'published' or c.instructor_id = auth.uid() or public.is_admin()))
);
create policy "المعلم يدير دروس دوراته" on public.lessons for all using (
  exists (select 1 from public.courses c where c.id = course_id and (c.instructor_id = auth.uid() or public.is_admin()))
);

-- الاشتراكات
create policy "الطالب يرى اشتراكاته" on public.enrollments for select using (student_id = auth.uid() or public.is_admin() or exists (select 1 from public.courses c where c.id = course_id and c.instructor_id = auth.uid()));
create policy "الطالب يشترك" on public.enrollments for insert with check (student_id = auth.uid());
create policy "الطالب يلغي اشتراكه" on public.enrollments for delete using (student_id = auth.uid() or public.is_admin());

-- تقدم الدروس
create policy "الطالب يدير تقدمه" on public.lesson_progress for all using (student_id = auth.uid() or public.is_admin());

-- الواجبات والتسليمات
create policy "قراءة الواجبات" on public.assignments for select using (true);
create policy "المعلم يدير الواجبات" on public.assignments for all using (public.is_teacher());
create policy "الطالب يرى تسليماته" on public.submissions for select using (student_id = auth.uid() or public.is_admin() or exists (select 1 from public.assignments a join public.courses c on c.id = a.course_id where a.id = assignment_id and c.instructor_id = auth.uid()));
create policy "الطالب يسلم الواجب" on public.submissions for insert with check (student_id = auth.uid());
create policy "المعلم يقيّم التسليمات" on public.submissions for update using (public.is_teacher());

-- الحصص المباشرة
create policy "قراءة الحصص المباشرة" on public.live_sessions for select using (true);
create policy "المعلم يدير الحصص" on public.live_sessions for all using (public.is_teacher());

-- المدفوعات
create policy "الطالب يرى مدفوعاته" on public.payments for select using (student_id = auth.uid() or public.is_admin());
create policy "الإدارة تدير المدفوعات" on public.payments for all using (public.is_admin());

-- الشهادات
create policy "صاحب الشهادة يراها" on public.certificates for select using (student_id = auth.uid() or public.is_admin());
create policy "الإدارة تصدر الشهادات" on public.certificates for all using (public.is_admin());

-- التقييمات
create policy "قراءة التقييمات" on public.reviews for select using (true);
create policy "الطالب يضيف تقييمه" on public.reviews for insert with check (student_id = auth.uid());

-- رسائل التواصل
create policy "الجميع يرسل رسالة" on public.contact_messages for insert with check (true);
create policy "الإدارة تقرأ الرسائل" on public.contact_messages for select using (public.is_admin());
