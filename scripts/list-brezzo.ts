import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabase = createClient(
  process.env.PUBLIC_SUPABASE_URL!,
  process.env.PUBLIC_SUPABASE_SERVICE_KEY!
);

const { data, error } = await supabase
  .from('landings')
  .select('client_slug, slug, id')
  .eq('client_slug', 'brezzo');

if (error) {
  console.error('Error:', error);
  process.exit(1);
}

console.log('Landings brezzo:');
data?.forEach((l) => console.log(`  - ${l.client_slug}/${l.slug} (${l.id})`));