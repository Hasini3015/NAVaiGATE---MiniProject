
-- Saved plans table
CREATE TABLE public.saved_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  destination_id text NOT NULL,
  destination_name text NOT NULL,
  travel_dates jsonb NOT NULL DEFAULT '{}',
  preferences jsonb NOT NULL DEFAULT '{}',
  selected_tier text NOT NULL DEFAULT 'budget',
  plan_data jsonb NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'confirmed',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.saved_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own plans" ON public.saved_plans FOR SELECT TO authenticated USING (public.is_self(user_id));
CREATE POLICY "Users can create own plans" ON public.saved_plans FOR INSERT TO authenticated WITH CHECK (public.is_self(user_id));
CREATE POLICY "Users can update own plans" ON public.saved_plans FOR UPDATE TO authenticated USING (public.is_self(user_id));
CREATE POLICY "Users can delete own plans" ON public.saved_plans FOR DELETE TO authenticated USING (public.is_self(user_id));

-- Notifications table
CREATE TABLE public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  plan_id uuid REFERENCES public.saved_plans(id) ON DELETE CASCADE,
  title text NOT NULL,
  message text NOT NULL,
  type text NOT NULL DEFAULT 'reminder',
  is_read boolean NOT NULL DEFAULT false,
  scheduled_for timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications" ON public.notifications FOR SELECT TO authenticated USING (public.is_self(user_id));
CREATE POLICY "Users can update own notifications" ON public.notifications FOR UPDATE TO authenticated USING (public.is_self(user_id));
CREATE POLICY "Users can create own notifications" ON public.notifications FOR INSERT TO authenticated WITH CHECK (public.is_self(user_id));

-- Trigger for updated_at on saved_plans
CREATE TRIGGER update_saved_plans_updated_at
  BEFORE UPDATE ON public.saved_plans
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
