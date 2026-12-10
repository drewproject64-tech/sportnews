import pg from 'pg';
export const db=process.env.DATABASE_URL?new pg.Pool({connectionString:process.env.DATABASE_URL,max:8,connectionTimeoutMillis:5000}):null;
export async function q(sql,params=[]){if(!db)throw Error('Database unavailable');return (await db.query(sql,params)).rows;}
