/// <reference path="../.astro/types.d.ts" />

import type { User } from '@supabase/supabase-js';
import type { ContentBundle } from './lib/content';

interface ImportMetaEnv {
  readonly PUBLIC_SUPABASE_URL?: string;
  readonly PUBLIC_SUPABASE_ANON_KEY?: string;
  readonly SUPABASE_SERVICE_ROLE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare namespace App {
  interface Locals {
    adminUser?: User;
    content?: ContentBundle;
  }
}
