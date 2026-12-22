/*
 * Every phrase on the site, by name, as it was written to begin with. What is changed in the
 * admin is laid over these. The names of dishes, their prices and what she says about each one
 * are in lib/data/dishes.ts; aria-labels stay next to the thing they describe.
 *
 * This file stays on the server. The parts of the site that run in the browser are handed the
 * phrases in the first list; everything else is already in the page by the time it gets there.
 */

export const browserTexts = {
  /* ---------- the bar at the top, and the same words at the foot of the page ---------- */
  "nav.menu": "Menu",
  "nav.today": "Today's Menu",
  "nav.trays": "Family Trays",
  "nav.desserts": "Desserts",
  "nav.oil": "Olive Oil",
  "nav.story": "Our Story",
  "nav.contact": "Contact",
  "nav.order": "Order Now",

  /* ---------- home: her kitchen ---------- */
  "hero.title": "You look hungry.",
  "hero.text":
    "I’m Meddy. I cook the food Greek families eat at home: a few dishes a day, in big pots and deep trays. Go on, lift a lid.",
  "hero.button": "See today’s menu",
  "hero.stifado": "Stifado",
  "hero.stifado.line": "Beef stewed in red wine, with nearly as many little onions as meat.",
  "hero.gemista": "Gemista",
  "hero.gemista.line": "Tomatoes and peppers full of herby rice. No meat, and nobody ever asks where it went.",
  "hero.moussaka": "Moussaka",
  "hero.moussaka.line": "Aubergine, minced lamb and a good thick béchamel. Everybody wants the corner.",

  /* ---------- the day's table ---------- */
  "today.title": "Today's menu, cooked this morning",
  "today.text": "Here's exactly what's on the stove today. Order now while it's fresh.",
  "today.all": "See full menu",
  "today.empty": "Nothing on the stove today. Come back tomorrow.",
  "week.day": "Day",
  "week.empty": "Kitchen closed",

  /* ---------- home: the bar with her face on it ---------- */
  "hungry.title": "How hungry are you?",
  "hungry.text": "One portion or the whole tray?",
  "hungry.from": "Peckish",
  "hungry.to": "Starving",
  "hungry.1": "One piece. Sit down for it, at least.",
  "hungry.2": "Two. One for now, one for the fridge.",
  "hungry.3": "Half the tray. Now we’re talking.",
  "hungry.4": "Four. You’ll tell people they were for sharing.",
  "hungry.5": "You’ve left one piece. How very British.",
  "hungry.6": "The whole tray. I’ll get the door.",
  "hungry.menu": "See the menu",
  "hungry.trays": "See the family trays",

  /* ---------- home: the whisk ---------- */
  "stir.eyebrow": "Same recipe, every time",
  "stir.1": "Round and round the whisk goes.",
  "stir.2": "The same way it always has.",
  "stir.3": "No shortcuts. No rushing. Just time.",

  /* ---------- home: the morning note ---------- */
  "news.eyebrow": "Never miss a moussaka",
  "news.title": "Get today’s menu in your inbox",
  "news.text":
    "Every morning, a short note with what’s cooking that day. No\u00A0spam, just the menu and the occasional story from the kitchen.",
  "news.button": "Subscribe",
  "news.done": "Subscribed",
  "news.thanks": "Thank you. Mrs Meddy will see you in the morning. 🍋",

  /* ---------- home: the oil ---------- */
  "oil.title.1": "Run out of olive oil?",
  "oil.title.2": "Pop round.",
  "oil.text.1": "I always keep a good bottle for the neighbours.",
  "oil.text.2": "It’s the same oil I cook with, and I’m not shy with it.",
  "oil.button": "Get a bottle",

  /* ---------- home: the neighbour ---------- */
  "neighbour.title": "Who’s the new neighbour?",
  "neighbour.text": "That’ll be me. I’m still unpacking the pots. Leave me your email and I’ll knock when the kitchen opens.",
  "neighbour.label": "Your email",
  "neighbour.button": "Knock for me",
  "neighbour.note": "One email, the day we open. That’s all.",
  "neighbour.wrong": "I can’t find you with that one. It should look like you@example.com.",
  "neighbour.done": "Lovely. I’ll knock for you.",

  /* ---------- the menu ---------- */
  "category.vegetarian": "Vegetarian",
  "category.vegan": "Vegan",
  "category.soups": "Soups",
  "category.meat": "Meat",
  "category.family-trays": "Family Trays",
  "category.desserts": "Desserts",
  "category.olive-oil": "Olive Oil",
  "category.weekly-specials": "Weekly Specials",
  "menu.all": "All",
  "menu.empty": "Nothing in this category today. Check back tomorrow.",
  "menu.add": "Add to basket",

  /* ---------- the window that opens on a dish ---------- */
  "window.made": "Made with",
  "window.usual": "Usually made with",
  "window.usual.note": "That’s the usual way in Greece. Our own recipe is still to be confirmed.",
  "window.allergens": "Allergens",
  "window.allergens.none": "Still to be confirmed. If you have an allergy, please don’t go by this page.",
  "window.portion": "Portion",
  "window.size": "Size",
  "window.portion.none": "Still to be confirmed.",

  /* ---------- the basket ---------- */
  "basket.title": "Your basket",
  "basket.empty": "Your basket is empty, for now. Add something warm from the menu.",
  "basket.browse": "Browse the menu",
  "basket.remove": "Remove",
  "basket.total": "Subtotal",
  "basket.next": "Continue to pre-order",
  "basket.note": "Secure checkout arrives soon. For now, confirm your order through pre-order and we’ll take it from there.",

  /* ---------- the contact form ---------- */
  "form.name": "Name",
  "form.email": "Email",
  "form.subject": "Subject",
  "form.subject.hint": "Catering enquiry, feedback, a question…",
  "form.message": "Message",
  "form.send": "Send message",
  "form.sent": "Message sent",
  "form.sent.text": "Thank you. Mrs Meddy’s team will get back to you shortly.",

  /* ---------- the pre-order form ---------- */
  "order.how": "Collection or delivery?",
  "order.collection": "Collection",
  "order.delivery": "Delivery",
  "order.collection.date": "Collection date",
  "order.delivery.date": "Delivery date",
  "order.time": "Time",
  "order.address": "Delivery address",
  "order.address.hint": "Street, building, floor",
  "order.postcode": "Postcode",
  "order.choose": "Choose your meals",
  "order.meals": "Meals",
  "order.trays": "Family Trays",
  "order.notes": "Special instructions",
  "order.notes.hint": "Allergies, spice preference, anything we should know…",
  "order.name": "Full name",
  "order.phone": "Phone",
  "order.email": "Email",
  "order.yours": "Your pre-order",
  "order.type": "Type",
  "order.date": "Date",
  "order.nothing": "Choose meals from the list to build your order.",
  "order.total": "Total",
  "order.confirm": "Confirm pre-order",
  "order.sending": "Sending to the kitchen…",
  "order.collection.pay": "Payment is collected on collection for now. Online checkout is coming soon.",
  "order.delivery.pay": "Payment is collected on delivery for now. Online checkout is coming soon.",
  "order.received": "Pre-order received",
  "order.thanks": "Thank you, we’ll start cooking",
  "order.collection.done": "Your collection is set for {date} at {time}. We’ll confirm by email shortly. See you soon.",
  "order.delivery.done": "Your delivery is set for {date} at {time}. We’ll confirm by email shortly. See you soon.",
};

const pageTexts = {
  /* ---------- the foot of every page ---------- */
  "footer.about": "Home-cooked Greek food, made slowly, the way it was always meant to be. Fresh every day, never rushed.",
  "footer.explore": "Explore",
  "footer.meddy": "Mrs Meddy",
  "footer.pre-order": "Pre-order",
  "footer.faq": "FAQ",
  "footer.visit": "Visit & contact",
  "footer.hours": "Opening hours",
  "footer.closed": "Closed",
  "footer.line": "Made with love, not a factory line.",

  /* ---------- home ---------- */
  "table.eyebrow": "Today's table",
  "table.title": "Which one could you smell from the bus stop?",
  "table.text": "No shortcuts, no reheating from frozen. Every dish is cooked fresh, in small batches, exactly like it would be at a family table.",

  "categories.eyebrow": "Find your table",
  "categories.title": "A little of everything, made the same slow way",
  "categories.text": "From vegan gigantes to family-sized trays, every category gets the same care. Nothing is the 'safe option' on the side.",
  "category.vegetarian.text": "Garden vegetables, slow-baked in olive oil",
  "category.vegan.text": "Plant-based, still full of grandmother's love",
  "category.soups.text": "Simmered low and slow, all day long",
  "category.meat.text": "Braised, roasted, never rushed",
  "category.family-trays.text": "One tray, the whole table fed",
  "category.desserts.text": "Sweet endings, made the old way",
  "category.olive-oil.text": "The oil we cook with, by the bottle",
  "category.weekly-specials.text": "What's simmering on the stove this week",

  "why.eyebrow": "Why Mrs Meddy",
  "why.title": "Everything a home kitchen should be",
  "why.text": "Not a marketing checklist. This is simply how the kitchen has always run.",
  "why.1": "Fresh every day",
  "why.1.text": "Cooked that morning, not frozen and reheated on demand.",
  "why.2": "Traditional recipes",
  "why.2.text": "Passed down through generations, kept exactly as they were.",
  "why.3": "Small batch cooking",
  "why.3.text": "Cooked in trays, not vats, the way a kitchen should smell.",
  "why.4": "Family trays",
  "why.4.text": "Whole meals sized for the table, not the takeaway box.",
  "why.5": "Vegetarian options",
  "why.5.text": "A full rotating menu, not a single sad side dish.",
  "why.6": "Homemade desserts",
  "why.6.text": "Syrup-soaked and baked the same day you order.",
  "why.7": "Greek ingredients",
  "why.7.text": "Real olive oil, real feta, sourced the way yiayia would.",

  "week.eyebrow": "Cooking this week",
  "week.title": "The weekly menu",
  "week.text": "Like a real home kitchen, what's cooking changes with the day. Here's what's simmering, one day at a time.",

  "plan.eyebrow": "Plan ahead",
  "plan.title": "Pre-order your table's next meal",
  "plan.text": "Reserve today's menu or a family tray in advance. Collection or delivery, on your schedule.",
  "plan.button": "Start a pre-order",
  "plan.1": "Choose your meals",
  "plan.1.text": "Pick from the daily menu or a full family tray.",
  "plan.2": "Pick a time",
  "plan.2.text": "Choose collection or delivery, and the slot that suits you.",
  "plan.3": "We cook, you relax",
  "plan.3.text": "Everything is made fresh and ready exactly when promised.",

  "said.eyebrow": "From the table",
  "said.title": "What people feel, not just taste",
  "said.1": "I opened the box and it smelled exactly like my yiayia's kitchen. I wasn't ready for how much that would mean.",
  "said.1.name": "Eleni P.",
  "said.1.who": "Weekly regular",
  "said.2": "We order the Family Moussaka every Sunday now. It's less like takeaway and more like someone in the family cooked ahead for us.",
  "said.2.name": "Marcus T.",
  "said.2.who": "Family Trays customer",
  "said.3": "Everything tastes unhurried. You can tell nothing was rushed to get to your table. It's rare and it's wonderful.",
  "said.3.name": "Sofia D.",
  "said.3.who": "First-time customer",
  "said.4": "Our whole team pre-orders on Mondays now. The spinach pie alone converted three sceptics.",
  "said.4.name": "James R.",
  "said.4.who": "Office lunch order",
  "said.5": "As a Greek living abroad, this is the closest I've found to home. It genuinely made me emotional the first time.",
  "said.5.name": "Ariadne K.",
  "said.5.who": "Weekly regular",
  "said.6": "The gemista is the best vegetarian dish I've had all year, restaurant or otherwise. So much care in something so simple.",
  "said.6.name": "Priya N.",
  "said.6.who": "Vegetarian customer",

  /* ---------- the pages of food ---------- */
  "menu.eyebrow": "The full menu",
  "menu.title": "Everything we cook, all in one table",
  "menu.text": "Filter by what you're after. Every dish is made the same slow way, whichever category it's in.",

  "today.ahead": "Want to plan further ahead?",
  "today.ahead.text": "See the full weekly rotation and pre-order for any day this week.",
  "today.ahead.menu": "Full Menu",
  "today.ahead.order": "Pre-order ahead",

  "trays.eyebrow": "For the whole table",
  "trays.title": "One tray, the whole family fed",
  "trays.text": "Sunday lunch shouldn't take all morning. Order a full tray of our signature dishes and let everyone leave the table full.",
  "trays.button": "Pre-order a family tray",
  "trays.1": "Sized for the table",
  "trays.1.text": "Every tray feeds 4–6 people generously, not just enough.",
  "trays.2": "24 hours notice",
  "trays.2.text": "Order a day ahead so we can cook it properly, not rush it.",
  "trays.3": "Set it weekly",
  "trays.3.text": "Many families order the same tray every Sunday, on repeat.",
  "trays.list.eyebrow": "The trays",
  "trays.list.title": "Choose your family's Sunday",
  "trays.list.text": "Each tray is cooked to order in one dish, exactly the way it would be made for family, just sized for more chairs.",
  "trays.order": "Pre-order",
  "trays.order.rest": "this tray",

  "desserts.eyebrow": "Desserts",
  "desserts.title": "Left room for pudding?",
  "desserts.text": "No? You'll find some. Everybody does, once it's on the table.",

  "bottle.eyebrow": "Olive oil",
  "bottle.title": "A little of Greece, for your own kitchen",
  "bottle.text": "The same oil we cook with, so the flavour doesn't stop at our door.",

  /* ---------- the other pages ---------- */
  "story.eyebrow": "Our story",
  "story.title": "A Greek family kitchen, not a restaurant chain",
  "story.text": "We didn't set out to build a food brand. We set out to keep a recipe box alive, and it turned into Mrs Meddy.",
  "story.start.eyebrow": "Where it started",
  "story.start.title": "Recipes that were never written down, only remembered",
  "story.start.1":
    "Mrs Meddy is named after the woman who taught our family to cook: the kind of cook who never measured anything, who knew a dish was ready by smell, not by timer. Her moussaka. Her stifado. Her Sunday table that somehow always had room for one more chair.",
  "story.start.2":
    "When she was no longer able to cook for everyone herself, the family kept doing it her way: slowly, generously, without shortcuts. Mrs Meddy is that kitchen, open every day, for anyone who wants to feel like someone cooked for them.",
  "story.start.3": "We’re not trying to be the biggest. We’re trying to be the one place that still tastes like somebody’s home.",
  "story.how.eyebrow": "How we cook",
  "story.how.title": "Three things that never change",
  "story.how.1": "Grandmother's kitchen",
  "story.how.1.text": "Every recipe we cook today started at one table, made from memory, never from a book.",
  "story.how.2": "Sunday lunches",
  "story.how.2.text": "What began as feeding family on Sundays slowly became feeding anyone who missed that feeling.",
  "story.how.3": "The kitchen today",
  "story.how.3.text": "A small kitchen, cooking daily in small batches, the same way it always did, just for more tables.",
  "story.end.title": "Come taste what home cooking actually feels like",
  "story.end.text": "Start with today’s menu, or reserve a family tray for your next Sunday.",
  "story.end.menu": "Today’s Menu",
  "story.end.order": "Pre-order",

  "contact.eyebrow": "Say hello",
  "contact.title": "We'd love to hear from you",
  "contact.text": "Questions about an order, catering for an event, or just want to say the moussaka was good? We're listening.",

  "pre-order.eyebrow": "Plan ahead",
  "pre-order.title": "Pre-order your next meal",
  "pre-order.text": "Choose your meals, pick a time, and we'll have it ready, cooked fresh, exactly when you need it.",

  "faq.eyebrow": "Good to know",
  "faq.title": "Frequently asked questions",
  "faq.text": "Everything we're usually asked. If yours isn't here, just get in touch.",
  "faq.1": "How fresh is the food, really?",
  "faq.1.answer":
    "Everything is cooked that day, in small batches, the same way it would be at a family lunch. We don't cook ahead in bulk and freeze. If it's not fresh enough to serve at our own table, it doesn't leave the kitchen.",
  "faq.2": "Can I collect or do you deliver?",
  "faq.2.answer":
    "Both. Choose collection and pick a time that suits you, or choose delivery at checkout and we'll bring it to your door within our delivery area.",
  "faq.3": "Do you cater for vegetarians and vegans?",
  "faq.3.answer":
    "Yes, we have a full rotating selection of vegetarian and vegan dishes every day, not as an afterthought but as part of the core menu, from gemista to gigantes to fasolada.",
  "faq.4": "How far in advance should I pre-order Family Trays?",
  "faq.4.answer":
    "We recommend at least 24 hours notice for Family Trays so we can prepare them properly. They're cooked to order, not held ready-made on a shelf.",
  "faq.5": "Is the menu the same every day?",
  "faq.5.answer":
    "No. Like a real home kitchen, our menu changes daily depending on what's in season and what's simmering that day. Check Today's Menu or the Weekly Menu to see what's cooking.",
  "faq.6": "Do you offer catering for events?",
  "faq.6.answer":
    "We do. Get in touch through our contact page with your event size and date, and we'll help you put together a spread that feels like a proper family table.",
  "faq.more": "Still have a question?",
  "faq.more.text": "We’re happy to help. Reach out and someone from the kitchen will get back to you.",
  "faq.more.button": "Contact us",

  "lost.title": "This table hasn’t been set",
  "lost.text": "The page you’re looking for doesn’t exist, but there’s always something warm on the menu.",
  "lost.button": "Back to the kitchen",

  /* ---------- what Google shows. The name of the site is added to every title but the first ---------- */
  "google.home": "Mrs Meddy | Home cooked. Made with love.",
  "google.home.text":
    "Mrs Meddy brings slow-cooked, home-style Greek meals to your table: the same recipes passed down through generations, made fresh every single day.",
  "google.menu": "Menu",
  "google.menu.text": "The full Mrs Meddy menu: vegetarian, vegan, soups, meat, desserts and more, cooked fresh every day.",
  "google.today": "Today's Menu",
  "google.today.text": "What Mrs Meddy is cooking today: fresh, in small batches, ready to order.",
  "google.family-trays": "Family Trays",
  "google.family-trays.text":
    "Order whole trays of Mrs Meddy's signature dishes, sized to feed the whole family. No cooking, no washing up.",
  "google.desserts": "Desserts",
  "google.desserts.text": "Greek desserts from Mrs Meddy's kitchen, soaked in syrup and baked the same day you order.",
  "google.olive-oil": "Olive Oil",
  "google.olive-oil.text": "Take a bottle home: the same extra virgin olive oil Mrs Meddy's kitchen cooks with.",
  "google.about": "Our story",
  "google.about.text":
    "The story of Mrs Meddy: a Greek family, recipes passed down through generations, and a kitchen that never took shortcuts.",
  "google.contact": "Contact",
  "google.contact.text": "Get in touch with Mrs Meddy: questions, catering enquiries, or just to say hello.",
  "google.pre-order": "Pre-order",
  "google.pre-order.text": "Reserve today's menu or a family tray ahead of time. Choose collection or delivery and a time that suits you.",
  "google.faq": "FAQ",
  "google.faq.text": "Answers to common questions about ordering, delivery and our menu.",
};

export const firstTexts = { ...browserTexts, ...pageTexts };

export type TextId = keyof typeof firstTexts;
/** The ones a part that runs in the browser may ask for. */
export type BrowserTextId = keyof typeof browserTexts;
