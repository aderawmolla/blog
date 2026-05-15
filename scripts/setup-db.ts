import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseServiceKey) {
  console.error('Error: SUPABASE_SERVICE_ROLE_KEY is missing in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function setup() {
  console.log('Starting system setup...');

  // 1. Create Bucket
  const bucketName = process.env.NEXT_PUBLIC_BUCKET_NAME || 'posts';
  console.log(`Checking bucket: ${bucketName}...`);
  const { data: bucketData, error: bucketError } = await supabase.storage.getBucket(bucketName);
  
  if (bucketError) {
    console.log(`Creating bucket: ${bucketName}...`);
    const { error: createError } = await supabase.storage.createBucket(bucketName, {
      public: true,
    });
    if (createError) console.error('Error creating bucket:', createError.message);
    else console.log('Bucket created successfully!');
  } else {
    console.log('Bucket already exists.');
  }

  // 2. Create Table (Using SQL RPC or explaining why we can't)
  // Note: Standard Supabase JS client cannot run raw SQL unless an RPC is already defined.
  // We will explain to the user that they should run the SQL once, OR we use a migration tool.
  
  console.log('\n--- IMPORTANT ---');
  console.log('I have ensured the storage bucket is ready.');
  console.log('To create the "posts" table without manual SQL, please run the following command if you have the Supabase CLI:');
  console.log('supabase db push');
  console.log('\nAlternatively, paste the SQL provided in the previous message into the Supabase SQL Editor once.');
  console.log('--- --- --- ---\n');
}

setup();
