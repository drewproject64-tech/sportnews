// Keep all bot navigation inside the same Telegram Mini App.
export function appUrl(base,tab='home') {
  const url=new URL(base);
  if(url.protocol!=='https:'||url.username||url.password) throw new Error('WEB_APP_URL must be a public HTTPS URL');
  url.searchParams.delete('tab');
  if(tab!=='home')url.searchParams.set('tab',tab);
  return url.href;
}
export function launchButton(base,tab='home',text='Launch SportPulse'){
  return {text,web_app:{url:appUrl(base,tab)}};
}
export function welcomeKeyboard(base){
  return {inline_keyboard:[[launchButton(base)],[launchButton(base,'home','Latest News'),launchButton(base,'matches','Match Updates')]]};
}
export function botReply(command,base){
  const single=(tab,text)=>({inline_keyboard:[[launchButton(base,tab,text)]]});
  switch(command){
    case '/start':return {text:'Welcome to SportPulse!\n\nYour sports news, scores and fixtures — all in one place. Tap below to get started.',reply_markup:welcomeKeyboard(base)};
    case '/help':return {text:'Open SportPulse to read sports news, check matches and manage your preferences. To stop notifications, use /unsubscribe.',reply_markup:single('home','Launch SportPulse')};
    case '/news':return {text:'Explore the latest sports headlines.',reply_markup:single('home','Open Latest News')};
    case '/matches':return {text:'Check available scores, fixtures and results.',reply_markup:single('matches','Open Match Center')};
    case '/settings':return {text:'Manage your preferences and notifications.',reply_markup:single('profile','Open Settings')};
    default:return null;
  }
}
