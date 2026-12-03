// Gambit's help bot brain. A curated knowledge base, NOT an LLM: there is no API
// key to leak and it cannot hallucinate a wrong answer about money. It also
// contains ZERO knowledge of the admin panel, vaults, relayer or owner wallet by
// construction, it cannot leak what is not in here. Scope is strictly the
// player's world: what Gambit is, how to earn, how to play, how to get around.
//
// Voice: plain, human, no dashes, no hype. Short answers a first-timer gets.

interface Entry {
  id: string;
  /** shown as a suggestion / the "question" bubble */
  q: string;
  /** words or phrases that should route a question to this answer */
  keywords: string[];
  a: () => string;
}

const ENTRIES: Entry[] = [
  {
    id: "what",
    q: "What is Gambit?",
    keywords: ["what is gambit", "whats gambit", "about gambit", "explain gambit", "tell me about", "what can i do", "how does gambit"],
    a: () =>
      "Gambit is where you play classic board games like chess, Naija Whot, tic tac toe, snakes and Block Blitz. Play free against the bot to warm up, or stake a little and play a real person for real money. Win and it lands in your wallet the moment the game ends.",
  },
  {
    id: "free",
    q: "Is it free to play?",
    keywords: ["free", "cost", "how much", "do i pay", "price", "spend"],
    a: () =>
      "Yes. You can play the bot for free as much as you like. You only put money down if you choose to play a staked match against a real person.",
  },
  {
    id: "start",
    q: "How do I start?",
    keywords: ["start", "begin", "how do i play", "first", "new", "get going", "how to play"],
    a: () =>
      "Open Gambit, pick a game and tap Play. You are signed in the moment you land, nothing to fill in. Start free against the bot to learn it, then try a staked match when you feel ready.",
  },
  {
    id: "earn",
    q: "How do I earn?",
    keywords: ["earn", "make money", "get paid", "win money", "reward", "profit", "cash"],
    a: () =>
      "Win a 1v1 for money and take the pot, paid the second the game ends. Every money match also gives you 1% of your entry back as cashback, win or lose, and you get 1% of every entry your invited friends play. Your free daily reward builds XP and keeps your streak alive.",
  },
  {
    id: "crypto",
    q: "Do I need crypto?",
    keywords: ["crypto", "bitcoin", "wallet", "need", "web3", "know crypto", "own"],
    a: () =>
      "No. Your wallet is ready the moment you land, nothing to set up. You do not need to know anything about crypto to play or to get paid.",
  },
  {
    id: "withdraw",
    q: "How do I cash out?",
    keywords: ["withdraw", "cash out", "cashout", "money out", "send money", "bank", "take out", "payout"],
    a: () =>
      "Your winnings land straight in your wallet the second the game ends, so there is nothing to claim. In MiniPay you cash out from your wallet screen the same way you would with any other money you hold.",
  },
  {
    id: "staking",
    q: "How does a staked match work?",
    keywords: ["stake", "staked", "bet", "wager", "opponent", "versus", "against someone", "1v1", "real match"],
    a: () =>
      "Pick a game and an amount: 2, 4 or 5, or type anything from 0.50 up to 5. Both players put in the same amount, the winner takes 95 percent, and it is paid to their wallet the second the game ends. A draw refunds both players.",
  },
  {
    id: "tokens",
    q: "Which money do I play with?",
    keywords: ["usdt", "usdm", "usdc", "stablecoin", "dollar", "what token", "currency", "which money"],
    a: () =>
      "Stablecoins, so 1 is about 1 dollar. You can stake and win in USDT, USDC or USDm, whichever one you already hold. Gambit picks it up from your wallet on its own.",
  },
  {
    id: "daily",
    q: "What is the daily reward?",
    keywords: ["daily", "reward", "claim", "gift", "everyday", "each day"],
    a: () =>
      "Tap the daily reward on the home screen once a day. You get XP straight away, no wallet popup and no waiting. Come back tomorrow to keep your streak going.",
  },
  {
    id: "streak",
    q: "What is a streak?",
    keywords: ["streak", "flame", "come back", "consecutive", "in a row", "days in a row"],
    a: () =>
      "Your streak grows every day you show up and claim your reward. Longer streaks pay bigger daily rewards, so try not to break it.",
  },
  {
    id: "referral",
    q: "How do referrals work?",
    keywords: ["refer", "referral", "invite", "friend", "link", "code", "bring people"],
    a: () =>
      "Share your invite link from your profile. Every time a friend who joined with it plays 1v1 for money, you get 1% of their entry, for as long as they keep playing. It is paid to your wallet daily once it reaches 0.10.",
  },
  {
    id: "support",
    q: "How do I contact support?",
    keywords: ["support", "help me", "contact", "complain", "complaint", "problem", "issue", "report", "email", "human", "agent"],
    a: () =>
      "Email us at afolabispagero71@gmail.com and a real person will reply. You can also message us on WhatsApp from Help & info on your profile. Please write to us, not to MiniPay: Gambit runs its own support.",
  },
  {
    id: "minipay",
    q: "Where do I play for money?",
    keywords: ["minipay", "download", "install", "website", "browser", "computer", "laptop", "desktop", "sign in", "login", "log in"],
    a: () =>
      "Matches for money run inside MiniPay, a free stablecoin wallet. Get it from minipay.to, then open Gambit from MiniPay's mini apps and you are signed in straight away. Playing against the AI works anywhere for free.",
  },
  {
    id: "cashback",
    q: "What is cashback?",
    keywords: ["cashback", "cash back", "money back", "rebate"],
    a: () =>
      "Every 1v1 for money gives you back 1% of your entry, win or lose. It adds up on your profile and is paid to your wallet daily once it reaches 0.10. A draw refunds your whole entry instead.",
  },
  {
    id: "safe",
    q: "Is my money safe?",
    keywords: ["safe", "trust", "scam", "legit", "real", "rug", "secure", "risk", "safety"],
    a: () =>
      "Every match and payout happens on Celo and anyone can check it on chain. The money you stake is held by a contract with no owner withdraw, so nobody can take it. Winners are paid automatically.",
  },
  {
    id: "fees",
    q: "What are the fees?",
    keywords: ["fee", "fees", "cut", "commission", "percent", "charge", "95", "5 percent"],
    a: () =>
      "The winner takes 95 percent of the pot. The small 5 percent keeps Gambit running. No deposits, no hidden charges, no withdrawal fees.",
  },
  {
    id: "games",
    q: "Which games can I play?",
    keywords: ["games", "which game", "what games", "chess", "whot", "snakes", "blitz", "list"],
    a: () =>
      "Chess, Naija Whot, Tic Tac Toe, Snakes and Ladders, and Block Blitz. Play any of them free against the bot, or staked against a real person.",
  },
  {
    id: "stuck",
    q: "My match got stuck or I was not paid",
    keywords: ["stuck", "lost money", "not paid", "didnt receive", "missing", "help", "problem", "error", "wrong"],
    a: () =>
      "If a match ever gets stuck, your stake is safe in escrow and you can reclaim it from the result screen. If something still looks off, email afolabispagero71@gmail.com with the room number and we will sort it.",
  },
];

export const SUGGESTIONS = [
  "How do I start?",
  "Is it free to play?",
  "How do I earn?",
  "How does a staked match work?",
  "Do I need crypto?",
  "Is my money safe?",
];

const FALLBACK =
  "Good question. Here are the things I can help with, tap one or ask me another way. For anything else, email afolabispagero71@gmail.com.";

// Conversation, not questions. New users open with "hi" far more than a real
// question, so we greet warmly and point them at what to ask, instead of the
// cold "I'm not sure". Checked BEFORE the knowledge matcher.
// greet / thanks / bye are anchored to the WHOLE message (with optional filler),
// so "hey how do i earn" still reaches the matcher and only a bare "hey" greets.
const RE = {
  greet: /^(hi+|hey+|hello+|yo+|sup|hiya|howdy|hola|gm|good ?(morning|afternoon|evening|day)|how ?far|howfar|wetin dey|wa?ssup|what'?s ?up)( there| gambit| bot| guys)?[\s!.,'"]*$/i,
  thanks: /^(thanks?|thank ?you|thankyou|thanx|thx|tanks|much love|nice one|appreciate( it)?)[\s!.,'"]*$/i,
  bye: /^(bye+|goodbye|see ?you|see ?ya|later|cya|good ?night)[\s!.,'"]*$/i,
  help: /\b(what can you (do|help)|how can you help|what do you do|what can i ask|show me the menu|list of topics?)\b/i,
  who: /\b(who are you|what are you|are you (a )?(bot|robot|human|real))\b/i,
};

function smallTalk(query: string): BotReply | null {
  const q = query.trim();
  if (RE.thanks.test(q))
    return { text: "Anytime. Ask me anything else, or jump in and play. Good luck out there.", matched: true };
  if (RE.help.test(q))
    return {
      text: "I can explain how to start, whether it is free, how to earn, staked matches, cashing out, fees, and whether your money is safe. Tap one below or just ask.",
      matched: true,
      suggestions: SUGGESTIONS,
    };
  if (RE.who.test(q))
    return {
      text: "I am the Gambit helper. I answer questions about playing and earning so you never feel lost. What do you want to know?",
      matched: true,
      suggestions: SUGGESTIONS.slice(0, 4),
    };
  if (RE.bye.test(q)) return { text: "See you on the board. Good luck out there.", matched: true };
  if (RE.greet.test(q))
    return {
      text: "Hey, welcome to Gambit. I can explain how to play, how to earn, and how to get around. What do you want to know?",
      matched: true,
      suggestions: SUGGESTIONS.slice(0, 4),
    };
  return null;
}

// Map the many ways people say a thing to one canonical word, so real questions
// match even when the wording is not the same. Applied to BOTH the question and
// the keywords, so it stays consistent. Longer phrases first.
const SYNONYMS: [RegExp, string][] = [
  [/\bcash ?out\b|\btake out\b|\bpay ?out\b|\bredeem\b|\bwithdrawal\b|\bwithdrawing\b/g, "withdraw"],
  [/\bmy money\b|\bfunds\b|\bearnings\b|\bwinnings\b|\bprofit\b/g, "money"],
  [/\bsign ?up\b|\bregister\b|\bcreate (an )?account\b|\bget started\b|\bgetting started\b/g, "start"],
  [/\bmake money\b|\bget paid\b|\bwin money\b/g, "earn"],
  [/\blegit\b|\bscam\b|\brug\b|\btrustworthy\b|\breliable\b|\bsecure\b/g, "safe"],
  [/\bnaira\b|\bpound\b|\bdollars?\b/g, "money"],
  [/\bopponent\b|\bother player\b|\bsomeone else\b|\breal person\b|\bvs\b|\bversus\b/g, "opponent"],
  [/\brules\b|\bhow to win\b/g, "play"],
  [/\bwhot\b|\bchess\b|\bsnakes?\b|\bladders?\b|\bblitz\b|\btic ?tac ?toe\b/g, "games"],
];

const normalize = (raw: string) => {
  let s = ` ${raw.toLowerCase().replace(/[^a-z0-9$ ]/g, " ").replace(/\s+/g, " ").trim()} `;
  for (const [re, to] of SYNONYMS) s = s.replace(re, to);
  return s.replace(/\s+/g, " ").trim();
};

/** Score how well a question matches an entry. Phrase hits weigh more. */
function score(query: string, e: Entry): number {
  const n = ` ${normalize(query)} `;
  let s = 0;
  for (const kw of e.keywords) {
    const k = normalize(kw);
    if (!k) continue;
    if (n.includes(` ${k} `)) s += k.includes(" ") ? 3 : 2; // whole word / phrase
    else if (n.includes(k)) s += k.includes(" ") ? 2 : 1; // substring
  }
  // shared meaningful words with the canonical question are a weak signal
  const qWords = new Set(normalize(e.q).split(" ").filter((w) => w.length > 3));
  for (const w of normalize(query).split(" ")) if (w.length > 3 && qWords.has(w)) s += 0.5;
  return s;
}

export interface BotReply {
  text: string;
  matched: boolean;
  /** "did you mean" candidate questions, shown as tappable chips */
  suggestions?: string[];
}

/**
 * Route a free-text question to the best curated answer, but only answer when
 * confident. When the top match is weak or two answers are close, we OFFER the
 * candidate questions instead of guessing, so the bot never confidently says the
 * wrong thing about someone's money.
 */
export function askBot(query: string): BotReply {
  if (!query.trim()) return { text: FALLBACK, matched: false, suggestions: SUGGESTIONS.slice(0, 4) };

  // greetings, thanks, "what can you do", handle these before the matcher so a
  // simple "hi" is met with a welcome, not a fallback
  const chat = smallTalk(query);
  if (chat) return chat;

  const ranked = ENTRIES.map((e) => ({ e, s: score(query, e) }))
    .sort((a, b) => b.s - a.s);
  const top = ranked[0];
  const second = ranked[1];

  // Confident: a clear hit that is clearly ahead of the runner-up (this covers a
  // single strong keyword like "withdraw" or "fees").
  if (top.s >= 2 && top.s - second.s >= 1.5) return { text: top.e.a(), matched: true };
  // Very strong hit, answer even if a second topic is somewhat close.
  if (top.s >= 4) return { text: top.e.a(), matched: true };

  // Some signal but two topics are close, ask rather than guess wrong.
  if (top.s >= 1) {
    const picks = ranked.filter((r) => r.s >= 1).slice(0, 3).map((r) => r.e.q);
    return {
      text: "I want to get this right. Did you mean one of these?",
      matched: false,
      suggestions: picks.length ? picks : SUGGESTIONS.slice(0, 4),
    };
  }

  // No real signal.
  return { text: FALLBACK, matched: false, suggestions: SUGGESTIONS.slice(0, 4) };
}
