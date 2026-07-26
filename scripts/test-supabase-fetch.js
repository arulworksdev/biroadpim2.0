import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://enzrgairdofabvjtzjqh.supabase.co';
const supabaseAnonKey = 'sb_publishable_-OASa4zHvP42VxlN4NKZBg_QdfAYf6N';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  console.log('Testing Supabase JS Client fetch...');
  const { data: users, error: err1 } = await supabase.from('users').select('*');
  console.log('Users:', users?.length, err1 || '');

  const { data: agendas, error: err2 } = await supabase.from('agendas').select('*');
  console.log('Agendas:', agendas?.length, err2 || '');

  const { data: news, error: err3 } = await supabase.from('news').select('*');
  console.log('News:', news?.length, err3 || '');

  const { data: ppidDocs, error: err4 } = await supabase.from('ppid_documents').select('*');
  console.log('PPID Docs:', ppidDocs?.length, err4 || '');
}

test();
