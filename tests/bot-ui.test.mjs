import test from 'node:test';
import assert from 'node:assert/strict';
import {appUrl,welcomeKeyboard,botReply} from '../server/bot-ui.mjs';
const base='https://example.com/';
test('primary button launches native Mini App, with two shortcuts',()=>{const k=welcomeKeyboard(base).inline_keyboard;assert.equal(k.length,2);assert.equal(k[0][0].text,'Launch SportPulse');assert.equal(k[0][0].web_app.url,base);assert.equal(k[1].length,2);assert.equal(k[1][1].web_app.url,base+'?tab=matches');});
test('commands link to the appropriate Mini App tab',()=>{for(const [cmd,tab] of [['/news','home'],['/matches','matches'],['/settings','profile'],['/help','home']]){const k=botReply(cmd,base).reply_markup.inline_keyboard;assert.equal(k.length,1);assert.equal(k[0][0].web_app.url,appUrl(base,tab));}assert.equal(botReply('/other',base),null);});
test('insecure or credential-bearing launch URLs rejected',()=>{assert.throws(()=>appUrl('http://localhost:5173'));assert.throws(()=>appUrl('https://user:password@example.com'));});
