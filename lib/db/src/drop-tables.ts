import { Client } from 'pg';

const databaseUrl = 'postgresql://csms_database_user:9mPIQhUwk4MApaBN5arXbcKEaZvJST2Q@dpg-d737ugpr0fns73fhhjcg-a.virginia-postgres.render.com/csms_database?sslmode=require';

const client = new Client({ 
  connectionString: databaseUrl,
  ssl: { rejectUnauthorized: false }
});

const queries = [
  'DROP TABLE IF EXISTS notifications CASCADE;',
  'DROP TABLE IF EXISTS settings CASCADE;',
  'DROP TABLE IF EXISTS rating_questions CASCADE;',
  'DROP TABLE IF EXISTS follow_ups CASCADE;',
  'DROP TABLE IF EXISTS import_logs CASCADE;',
  'DROP TABLE IF EXISTS branch_change_logs CASCADE;',
  'DROP TABLE IF EXISTS complaint_logs CASCADE;',
  'DROP TABLE IF EXISTS feedback CASCADE;',
  'DROP TABLE IF EXISTS complaints CASCADE;',
  'DROP TABLE IF EXISTS complaint_types CASCADE;',
  'DROP TABLE IF EXISTS invoices CASCADE;',
  'DROP TABLE IF EXISTS customers CASCADE;',
  'DROP TABLE IF EXISTS products CASCADE;',
  'DROP TABLE IF EXISTS branches CASCADE;',
  'DROP TABLE IF EXISTS users CASCADE;',
  'DROP TABLE IF EXISTS roles CASCADE;',
];

(async () => {
  try {
    await client.connect();
    console.log('Connected to database');
    
    for (const query of queries) {
      await client.query(query);
      console.log('Executed:', query);
    }
    
    console.log('All tables dropped successfully');
    await client.end();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
})();
