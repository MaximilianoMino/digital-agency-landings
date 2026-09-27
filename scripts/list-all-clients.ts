import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabase = createClient(
  process.env.PUBLIC_SUPABASE_URL!,
  process.env.PUBLIC_SUPABASE_SERVICE_KEY!
);

const { data, error } = await supabase
  .from('landings')
  .select('client_slug, slug, id');

if (error) {
  console.error('Error:', error);
  process.exit(1);
}

const byClient: Record<string, string[]> = {};
data?.forEach((l) => {
  if (!byClient[l.client_slug]) byClient[l.client_slug] = [];
  byClient[l.client_slug].push(l.slug);
});

console.log('All clients and landings:');
Object.entries(byClient).forEach(([client, slugs]) => {
  console.log(`  ${client}: ${slugs.join(', ')}`);
});