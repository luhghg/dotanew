/**
 * BUILD LAB — server.js
 * Node.js backend for Gemini AI build descriptions
 *
 * Setup:
 *   npm install express cors node-fetch   (or: npm install)
 *   node server.js
 *
 * Then open buildlab.html (served statically or via http-server)
 */

const express = require('express');
const cors    = require('cors');
const path    = require('path');

const app  = express();
const PORT = 3001;

// ── INSERT YOUR GEMINI API KEY HERE ──────────────────────────────
const GEMINI_API_KEY = 'AIzaSyBldbImUKpZrmky4Ms19Uo-e7u1_uUOGAI';
// Get one free at: https://aistudio.google.com/app/apikey
// Model: gemini-1.5-flash (fast + free tier)
// ─────────────────────────────────────────────────────────────────

app.use(cors());
app.use(express.json());

// Serve static files from the same directory
app.use(express.static(path.join(__dirname)));

// ── /api/generate-build-description ──────────────────────────────
app.post('/api/generate-build-description', async (req, res) => {
  const {
    heroName,
    heroAttribute,
    heroAttack,
    heroRole,
    items,
    cursedItems,
    cursedCount,
  } = req.body;

  if (!heroName || !items) {
    return res.status(400).json({ error: 'Missing heroName or items' });
  }

  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
    return res.status(503).json({ error: 'No Gemini API key configured in server.js' });
  }

  const prompt = buildPrompt({ heroName, heroAttribute, heroAttack, heroRole, items, cursedItems, cursedCount });

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature:     0.92,
            maxOutputTokens: 512,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      throw new Error(`Gemini API error ${geminiRes.status}: ${errText}`);
    }

    const geminiData  = await geminiRes.json();
    const rawText     = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

    // Extract JSON from response (Gemini may wrap in markdown code blocks)
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON object in Gemini response');

    const parsed = JSON.parse(jsonMatch[0]);
    res.json(parsed);

  } catch (err) {
    console.error('[Build Lab] Gemini error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── PROMPT BUILDER ────────────────────────────────────────────────
function buildPrompt({ heroName, heroAttribute, heroAttack, heroRole, items, cursedItems, cursedCount }) {
  const cursedNote = cursedCount > 0
    ? `This build includes ${cursedCount} cursed item(s): ${cursedItems}. Roast these choices harder.`
    : 'This build is relatively normal (suspicious).';

  return `You are a veteran Dota 2 player with 8000+ MMR and a sharp sense of humor.
You are reviewing a hero build and writing a description for a "Build Lab" feature.
Your tone: sarcastic, funny, like a Discord friend who has seen too many pubs.
But the builds should sound "strange yet possibly viable" — not completely trolling.
IMPORTANT: Write ALL text in RUSSIAN language only. Every word in the JSON values must be in Russian.

Hero: ${heroName}
Attribute: ${heroAttribute} | Attack: ${heroAttack} | Roles: ${heroRole}
Items: ${items}
${cursedNote}

Generate a build description. Respond with ONLY a valid JSON object, no markdown, no extra text:

{
  "buildName": "A creative, punchy name for this build (max 6 words, can be funny)",
  "buildIdea": "1-2 sentence concept. What is the IDEA behind this madness?",
  "howItWorks": "2-3 sentences. Explain the actual strategy — try to justify the items earnestly even if they're cursed.",
  "whyItsCursed": "1-2 sentences. Roast the worst item choices. Reference specific items if possible.",
  "playstyle": "2-3 sentences. How to play this — include at least one unhinged tip."
}

Rules:
- Use Dota 2 terminology (e.g. smoke, buyback, BKB, Black Hole, tangos)
- Reference the specific hero's known playstyle or abilities
- Max 600 total characters across all fields
- No asterisks or bullet points inside the JSON strings`;
}

// ── START ─────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  Build Lab API running at http://localhost:${PORT}`);
  console.log(`  Open: http://localhost:${PORT}/buildlab.html`);
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
    console.log('\n  [!] No Gemini API key set in server.js');
    console.log('      Get one free at: https://aistudio.google.com/app/apikey');
    console.log('      Set GEMINI_API_KEY in server.js line 18\n');
  } else {
    console.log('  [+] Gemini API key configured\n');
  }
});
