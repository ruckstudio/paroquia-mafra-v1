-- Add preferred_language column to profiles table
ALTER TABLE public.profiles
ADD COLUMN preferred_language text DEFAULT 'pt-PT';

-- Add constraint to ensure valid language codes
ALTER TABLE public.profiles
ADD CONSTRAINT profiles_preferred_language_check 
CHECK (preferred_language IN ('pt-PT', 'en'));