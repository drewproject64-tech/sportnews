import {db} from './db.mjs';import {readFile} from 'node:fs/promises';
if(!db){if(process.env.DEMO_MODE==='true')process.exit(0);throw Error('DATABASE_URL required');}
const c=await db.connect();try{await c.query('BEGIN');await c.query("SELECT pg_advisory_xact_lock(412886)");await c.query(await readFile(new URL('../migrations/001.sql',import.meta.url),'utf8'));await c.query('COMMIT');}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();await db.end();}
