import {createHmac,timingSafeEqual} from 'node:crypto';
export function validateInitData(raw,token,now=Math.floor(Date.now()/1000)){
 if(!raw||!token) throw Error('Telegram authentication required');
 const p=new URLSearchParams(raw);const hash=p.get('hash');if(!hash||!/^[a-f0-9]{64}$/i.test(hash)) throw Error('Invalid signature');
 if(new Set(p.keys()).size!==[...p.keys()].length) throw Error('Duplicate fields');
 p.delete('hash');const check=[...p].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>`${k}=${v}`).join('\n');
 const secret=createHmac('sha256','WebAppData').update(token).digest();const expected=createHmac('sha256',secret).update(check).digest();
 if(!timingSafeEqual(expected,Buffer.from(hash,'hex')))throw Error('Invalid signature');
 const date=Number(p.get('auth_date'));if(!Number.isInteger(date)||date>now+60||now-date>86400)throw Error('Expired session');
 const u=JSON.parse(p.get('user')||'null');if(!u||!Number.isSafeInteger(u.id)||u.id<=0)throw Error('Invalid user');return u;
}
