async function handleSend()  {
    const msg = inputVal.trim();
    if (!msg || isBotTyping) return;
    setInputVal('');
    if (stage === STAGE.NAME)  { handleNameSubmit(msg); return; }
    if (stage === STAGE.GREET_MOOD)  { setInputActive(false); addMsg('user', msg);
handleGreetingMood(msg); return;  }
    if (stage !== STAGE.CHAT)  return;
    if (isRestructed(msg))  { addMsg('bot', 'please ask me about movies only'); return; }
    addMsg('user',msg); setInputActive(false); setIsBotTyping(true);
    try  {
        const { reply } = await callAIWithSearch(msg);
        addMsg('bot', reply || 'let me think...Try asking again!');
    } catch { addMsg('bot', reply || 'Something went wrong. try again!');}
    finally { setIsBotTyping(false); setInputActive(true); }
}
const CHIPS = {
    'Hidden gems' : 'What are some hiddengem movies?',
    'Latest movies' : 'Recommand great movies from last 2 years.',
    'Something different' : 'Recommand something completely different.',
    'Top picks' : 'What are your top movies picks right now?',
};
async function handleChip(chip)  {
    addMsg('user', chip); setIsBotTyping(true);
    try  {
        const { reply } = await callAIWithSearch(CHIPS[chip]);
        addMsg('bot', reply  || 'Here are my picks!');
    } finally {setIsBotTyping(false); }
}