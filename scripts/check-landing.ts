import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabase = createClient(
  process.env.PUBLIC_SUPABASE_URL!,
  process.env.PUBLIC_SUPABASE_SERVICE_KEY!
);

const { data, error } = await supabase
  .from('landings')
  .select('id, client_slug, slug, config')
  .eq('client_slug', 'brzo')
  .in('slug', ['mb-landing-001', 'mb-landing-002', 'mb-landing-003']);

if (error) {
  console.error('Error:', error);
  process.exit(1);
}

data?.forEach((landing) => {
  console.log(`\n=== ${landing.client_slug}/${landing.slug} ===`);
  console.log('ID:', landing.id);
  const config = landing.config as any;
  console.log('Theme:', JSON.stringify(config.theme, null, 2));
  console.log('Hero variant:', config.sections?.find((s: any) => s.type === 'hero')?.data?.variant);
  console.log('Hero whatsappNumber:', config.sections?.find((s: any) => s.type === 'hero')?.data?.whatsappNumber);
  console.log('Hero whatsappMessage:', config.sections?.find((s: any) => s.type === 'hero')?.data?.whatsappMessage);
  console.log('Sections:', config.sections?.map((s: any) => s.type));
});