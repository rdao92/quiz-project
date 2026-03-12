# Coffee Personality Quiz - Requirements

## Personality → Coffee Pairings

| Personality | Coffee | Tagline |
|---|---|---|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |
| Indulgent Treat | Mocha with Whip | "Coffee is dessert" |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." |

## Result Display

**Show all percentages** - At the end, users see a breakdown of all 4 personalities with percentages (e.g. "50% Bold Adventurer, 30% Zen Minimalist, 20% Night Owl") plus all coffee recommendations displayed. Images appear on the results screen only.

## Visual Style

**Minimal Warm** (Style 5):
- Layout: Minimal and clean like Style 2 (lots of whitespace, simple typography, no borders)
- Colors: Warm earth tones like Style 4 (background: #f5ede0, card: #fffaf4, accent: #c8824a, text: #3d2b1a)
- Fonts: Lora serif for headings, DM Sans for body
- Progress bar: thin single line in warm brown
- Buttons: simple rectangular, warm brown (#c8824a), no border radius
- Answer options: separated by thin lines, radio button style, no cards/boxes

## Images

- Yes - one image per personality result
- Images appear on the **results screen only** (not during questions)
- Image files (already downloaded to `public/images/`):
  - `espresso.jpg` → Bold Adventurer
  - `red-eye.jpg` → Night Owl
  - `mocha.jpg` → Indulgent Treat
  - `black-coffee.jpg` → Zen Minimalist

## Icons / Answer Options

- **No icons** - text-only answer options
- Clean, minimal text list with radio button style selectors

## Quiz Questions

**Q1: It's Friday night. What are you actually doing?**
- Researching the most intense hiking trail I can find this weekend → Bold Adventurer
- Still at my desk at midnight, I'll sleep when I'm dead → Night Owl
- Ordering dessert before dinner because life is short → Indulgent Treat
- Sitting in silence with a good book and zero notifications → Zen Minimalist

**Q2: Pick a Netflix show to binge:**
- Alone (survival show, extreme conditions) → Bold Adventurer
- Midnight Mass (best watched at 2am) → Night Owl
- The Great British Bake Off → Indulgent Treat
- A nature documentary with no plot → Zen Minimalist

**Q3: You have a free Saturday with no plans. What happens?**
- I book something spontaneous within the hour → Bold Adventurer
- I sleep until noon and feel zero guilt → Night Owl
- I treat myself to a long, indulgent brunch → Indulgent Treat
- I do absolutely nothing and it's perfect → Zen Minimalist

**Q4: Pick a color that speaks to you:**
- Blazing orange → Bold Adventurer
- Deep midnight blue → Night Owl
- Rich chocolate brown → Indulgent Treat
- Clean white → Zen Minimalist

**Q5: What's your relationship with mornings?**
- I wake up early and attack the day → Bold Adventurer
- Mornings are a myth I don't believe in → Night Owl
- Mornings are for pastries and taking my time → Indulgent Treat
- Coffee first, everything else later → Zen Minimalist

**Q6: You're stranded on a desert island. You get one item:**
- A map and compass → Bold Adventurer
- Night-vision goggles → Night Owl
- A 5-star chef → Indulgent Treat
- Nothing - finally some peace and quiet → Zen Minimalist

## Scoring Logic

Each answer maps to one personality. At the end, tally the count for each personality and display all results as percentages. Show all 4 personality cards with their coffee recommendation and image, ranked by percentage (highest first).
