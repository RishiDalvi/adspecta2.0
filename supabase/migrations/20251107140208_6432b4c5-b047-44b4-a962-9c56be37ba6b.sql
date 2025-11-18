-- Create app_role enum
CREATE TYPE public.app_role AS ENUM ('advertiser', 'provider', 'admin');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  company_name TEXT,
  city TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS policies for profiles
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;

-- RLS policies for user_roles
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

-- Create ad_spaces table
CREATE TABLE public.ad_spaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('stable', 'moveable')),
  type TEXT NOT NULL,
  city TEXT NOT NULL,
  area TEXT NOT NULL,
  dimensions TEXT,
  tier TEXT CHECK (tier IN ('Premium', 'Standard', 'Economy')),
  visibility_rating INTEGER CHECK (visibility_rating BETWEEN 1 AND 5),
  traffic_estimate TEXT,
  price NUMERIC NOT NULL CHECK (price > 0),
  price_unit TEXT NOT NULL CHECK (price_unit IN ('month', 'day', 'km')),
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  photos TEXT[] DEFAULT '{}',
  vehicle_type TEXT,
  route TEXT,
  available_time_slots TEXT,
  booking_min_days INTEGER,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'pending', 'published', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.ad_spaces ENABLE ROW LEVEL SECURITY;

-- RLS policies for ad_spaces
CREATE POLICY "Anyone can view published ad spaces"
  ON public.ad_spaces FOR SELECT
  USING (status = 'published' OR auth.uid() = provider_id);

CREATE POLICY "Providers can create their own ad spaces"
  ON public.ad_spaces FOR INSERT
  WITH CHECK (
    auth.uid() = provider_id 
    AND public.has_role(auth.uid(), 'provider')
  );

CREATE POLICY "Providers can update their own ad spaces"
  ON public.ad_spaces FOR UPDATE
  USING (
    auth.uid() = provider_id 
    AND public.has_role(auth.uid(), 'provider')
  );

CREATE POLICY "Providers can delete their own ad spaces"
  ON public.ad_spaces FOR DELETE
  USING (
    auth.uid() = provider_id 
    AND public.has_role(auth.uid(), 'provider')
  );

-- Create storage bucket for ad space photos
INSERT INTO storage.buckets (id, name, public) 
VALUES ('adspace-photos', 'adspace-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "Anyone can view ad space photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'adspace-photos');

CREATE POLICY "Providers can upload ad space photos"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'adspace-photos' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Providers can update their own photos"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'adspace-photos' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Providers can delete their own photos"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'adspace-photos' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_ad_spaces_updated_at
  BEFORE UPDATE ON public.ad_spaces
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Function to automatically create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, company_name, city)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NEW.email,
    NEW.raw_user_meta_data->>'company_name',
    NEW.raw_user_meta_data->>'city'
  );
  
  -- Assign role if provided in metadata
  IF NEW.raw_user_meta_data->>'role' IS NOT NULL THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, (NEW.raw_user_meta_data->>'role')::app_role);
  END IF;
  
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();