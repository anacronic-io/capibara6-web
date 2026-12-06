(function () {
  var en = {
    'skip': 'Skip to content',
    'nav.how': 'How it works',
    'nav.tour': 'Product',
    'tour.title': 'A look inside',
    'tour.lead': 'A tour of the app: what you see when you sign in, how it shows what it did, where every tool lives and how it works on several things at once.',
    'tour.note': 'App screenshots with sample data.',
    'tour.start.alt': 'Capibara6 start screen with suggested tasks',
    'tour.start.t': 'Start with a task, not a blank page',
    'tour.start.d': 'When you sign in you see real tasks ready to use: email, WhatsApp, CRM, invoices, reports and dashboards. Pick one and the message fills in; just change what is in brackets.',
    'tour.start.p1': 'Sample tasks for every area of your business',
    'tour.start.p2': 'Your connected tools, always in view',
    'tour.start.p3': 'Type in your own words or dictate by voice',
    'tour.plan.alt': 'Capibara6 reply with its verifiable plan expanded',
    'tour.plan.t': 'Every answer shows what it did',
    'tour.plan.d': 'Capibara6 does more than reply. Open the plan and you see every step: the tool it used, with which data and how long it took. If something fails, it tells you.',
    'tour.plan.p1': 'Verifiable plan with its steps and results',
    'tour.plan.p2': 'Helpful suggestions below, like automating what you repeat',
    'tour.plan.p3': 'No made-up successes',
    'tour.tools.alt': 'Capibara6 Tools menu',
    'tour.tools.t': 'Every tool, in one menu',
    'tour.tools.d': 'The Tools button gathers everything you can do, each with a name and a one-line explanation: WhatsApp, agent teams, model comparison, search your documents, automations and code.',
    'tour.tools.p1': 'Switches for swarm mode and document search',
    'tour.tools.p2': 'Export a conversation or start over',
    'tour.integrations.alt': 'Capibara6 integrations panel',
    'tour.integrations.t': 'Connect your business in minutes',
    'tour.integrations.d': 'The sidebar tells you what is connected and what is not. Click Connect and add Google Workspace, your CRM, WhatsApp, Odoo with VeriFactu or Mautic from a single panel.',
    'tour.integrations.p1': 'Each user connects their own accounts',
    'tour.integrations.p2': 'Agent teams and system status always at hand',
    'tour.jobs.alt': 'Several requests running at once, with their progress and the Tasks panel',
    'tour.jobs.t': 'Ask for several things at once, without waiting',
    'tour.jobs.d': 'Every request becomes a task that moves on its own. The message box is free right away, and each reply shows how far along it is and what it is doing. The Tasks panel keeps everything in view: chats, agent teams and code runs.',
    'tour.jobs.p1': 'Live percentage and current step for every task',
    'tour.jobs.p2': 'Priority to order your queued tasks, and cancel whenever you like',
    'tour.jobs.p3': 'Independent steps of a plan run in parallel',
    'tour.jobs.p4': 'Only you see your tasks; they never mix with other users\' tasks',
    'tour.ask.alt': 'Capibara6 asks whether to wait for a running task or go ahead now',
    'tour.ask.t': 'It asks before getting ahead of itself',
    'tour.ask.d': 'If your request seems to depend on something still running, Capibara6 does not guess: it asks whether to wait for it to finish and use its result, or go ahead separately now.',
    'tour.ask.p1': '"Wait for it to finish" uses the earlier task\'s result',
    'tour.ask.p2': '"Do it now" runs it in parallel',
    'tour.ask.p3': 'Actions with real effects, like a message or an invoice, are never cut off halfway',
    'tour.mobile.alt': 'Capibara6 Tasks panel on a mobile phone',
    'tour.mobile.t': 'On your phone too',
    'tour.mobile.d': 'The same experience on your phone: suggested tasks, tools and verifiable answers. The Tasks button in the header shows how many are running and opens the full panel.',
    'tour.mobile.p1': 'The same tools as on desktop',
    'tour.mobile.p2': 'Follow, prioritize or cancel your tasks from your phone',
    'nav.integrations': 'Integrations',
    'nav.deploy': 'Deployment',
    'nav.security': 'Security',
    'nav.faq': 'FAQ',
    'cta.demo': 'Request a demo',
    'cta.how': 'See how it works',
    'hero.badge': 'Access coming soon · Demos on request',
    'hero.title': 'AI agents that do <span class="grad">real work</span> for your business',
    'hero.lead': 'One chat that sends emails, books meetings, updates your CRM, issues invoices, replies on WhatsApp and builds reports. Every answer is based on what actually happened, never on what the model imagines.',
    'mock.aria': 'Example conversation with Capibara6',
    'mock.caption': 'Illustrative example',
    'mock.user': 'Invoice Acme for the two projects closed this month and let them know on WhatsApp.',
    'mock.plan': 'Verifiable plan',
    'mock.s1': 'Find Acme\'s won deals',
    'mock.s2': 'Issue invoice with VeriFactu',
    'mock.s3': 'Send WhatsApp notice',
    'mock.bot': 'Done. I issued the invoice with VeriFactu and sent the WhatsApp to Acme. Open the plan to see every step.',
    'stats.tools': 'tools',
    'stats.integrations': 'integrations',
    'stats.workspace': 'isolated workspace per user',
    'stats.deploy': 'deployment modes',
    'how.title': 'How it works',
    'how.lead': 'Capibara6 doesn\'t just answer: it turns every request into a plan, runs it with your tools and tells you what really happened.',
    'how.s1.t': 'Ask for what you need',
    'how.s1.d': 'In plain language, as you would ask a colleague. You can attach PDFs, Word files or spreadsheets.',
    'how.s2.t': 'Capibara6 plans it',
    'how.s2.d': 'It splits the task into steps and picks the right tool for each one. The plan is saved and you can open it.',
    'how.s3.t': 'It runs it and shows the proof',
    'how.s3.d': 'What you see comes from each tool\'s real result. If something fails or isn\'t possible, it tells you instead of pretending.',
    'pillars.title': 'What makes Capibara6 different',
    'p1.t': 'Answers anchored to reality',
    'p1.d': 'Every answer carries a plan with its steps and results. Ask "why did you do that?" and get the explanation.',
    'p2.t': 'An isolated workspace per user',
    'p2.d': 'Their own knowledge base, automations, ERP, credentials, documents and memory. Nothing crosses between users.',
    'p3.t': 'Learns how you work',
    'p3.d': 'It remembers your preferences across sessions with an auditable memory, and discards anything that looks like a password or key.',
    'p4.t': 'No single-provider lock-in',
    'p4.d': 'It works with several AI models, cloud or local, and switches automatically if one fails.',
    'p5.t': 'Dashboards in plain language',
    'p5.d': '"Put my WhatsApp inbox on top" creates a live panel backed by a real tool.',
    'p6.t': 'Everything it creates, findable',
    'p6.d': 'Charts, PDFs, documents and audio are stored and can be found later by asking in plain language.',
    'uses.title': 'For every team in your company',
    'u1.t': 'Sales',
    'u1.d': 'Log contacts and deals in the CRM, prepare follow-ups and reply to customers on WhatsApp.',
    'u2.t': 'Finance & admin',
    'u2.d': 'Issue VeriFactu invoices from Odoo and generate the documents you need as PDF or Word.',
    'u3.t': 'Marketing',
    'u3.d': 'Launch campaigns in Mautic and automate repetitive work with n8n workflows.',
    'u4.t': 'Management',
    'u4.d': 'Live dashboards, reports with charts and answers about your own documents.',
    'int.title': 'Connected to the tools you already use',
    'i1': 'Gmail, Calendar, Drive, Docs and Sheets',
    'i2': 'Messages, files and voice notes',
    'i3': 'Contacts, deals and pipeline',
    'i4': 'ERP and Spanish e-invoicing (AEAT)',
    'i5': 'Marketing campaigns',
    'i6': 'Workflow automation',
    'i7.t': 'Web & code',
    'i7': 'Search, browsing and secure code execution',
    'i8': 'Connect any Model Context Protocol server',
    'dep.title': 'Deploy it your way',
    'd1': 'Managed in the cloud with fast commercial models. Nothing to install.',
    'd2.t': 'On-premise, offline',
    'd2': 'On your own server with local open-source models. No data leaves your network.',
    'd3.t': 'Hybrid',
    'd3': 'Local models plus the cloud providers you allow. Every outbound connection is declared and can require approval.',
    'sec.title': 'Secure by default',
    'sec1': 'Tools only use each user\'s own credentials',
    'sec2': 'Personal, expiring links for generated files',
    'sec3': 'Fail-closed authentication and session revocation',
    'sec4': 'Network guard that logs or blocks every outbound connection',
    'sec5': 'Data export compatible with the Data Transfer Project',
    'acc.badge': 'Closed beta',
    'acc.title': 'Access coming soon',
    'acc.lead': 'Capibara6 is in a closed beta with a small group of companies. While we open access, we run guided demos on request.',
    'acc.write': 'Or write to us at',
    'faq.title': 'Frequently asked questions',
    'q1': 'When can I use it?',
    'a1': 'We are in a closed beta. If you want to try it with your team, request a demo and we will let you know as soon as we open more seats.',
    'q2': 'Does my data leave my company?',
    'a2': 'It depends on how you deploy it. With SaaS, only the requests to the AI model. On-premise offline, none: everything stays in your network.',
    'q3': 'Which AI models does it use?',
    'a3': 'Several cloud providers and local open-source models. If one doesn\'t respond, it moves on to the next automatically.',
    'q4': 'Do I need a GPU?',
    'a4': 'Not for SaaS or hybrid mode with cloud models. For on-premise with local models we recommend a GPU.',
    'q5': 'Does it work with VeriFactu invoicing?',
    'a5': 'Yes. Capibara6 issues invoices through Odoo with the AEAT VeriFactu module.',
    'foot.by': 'Capibara6 is a product by',
    'foot.legal': 'Legal notice',
    'foot.privacy': 'Privacy'
  };

  var meta = {
    es: {
      title: document.title,
      description: document.querySelector('meta[name="description"]').content,
      mail: 'mailto:info@anachroni.co?subject=Demo%20de%20Capibara6',
      toggle: 'EN',
      toggleLabel: 'Change language to English'
    },
    en: {
      title: 'Capibara6 — AI agents that do real work for your business',
      description: 'Capibara6 is an AI agent platform for businesses: one chat connected to Google Workspace, WhatsApp, CRM, ERP with VeriFactu and marketing automation, with answers based on real results. Access coming soon; demos on request.',
      mail: 'mailto:info@anachroni.co?subject=Capibara6%20demo%20request',
      toggle: 'ES',
      toggleLabel: 'Cambiar idioma a español'
    }
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  var es = {};
  nodes.forEach(function (n) { es[n.getAttribute('data-i18n')] = n.innerHTML; });
  var altNodes = document.querySelectorAll('[data-i18n-alt]');
  var esAlt = {};
  altNodes.forEach(function (n) { esAlt[n.getAttribute('data-i18n-alt')] = n.getAttribute('alt'); });
  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  var esAria = {};
  ariaNodes.forEach(function (n) { esAria[n.getAttribute('data-i18n-aria')] = n.getAttribute('aria-label'); });

  var toggle = document.getElementById('lang-toggle');
  var mail = document.getElementById('demo-mail');

  function apply(lang) {
    var dict = lang === 'en' ? en : es;
    nodes.forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      if (dict[k] !== undefined) n.innerHTML = dict[k];
    });
    altNodes.forEach(function (n) {
      var k = n.getAttribute('data-i18n-alt');
      var v = lang === 'en' ? en[k] : esAlt[k];
      if (!v) return;
      n.setAttribute('alt', v);
      if (n.parentElement) n.parentElement.setAttribute('aria-label', v);
    });
    ariaNodes.forEach(function (n) {
      var k = n.getAttribute('data-i18n-aria');
      var v = lang === 'en' ? en[k] : esAria[k];
      if (v) n.setAttribute('aria-label', v);
    });
    var m = meta[lang];
    document.documentElement.lang = lang;
    document.title = m.title;
    document.querySelector('meta[name="description"]').content = m.description;
    if (mail) mail.href = m.mail;
    toggle.textContent = m.toggle;
    toggle.setAttribute('aria-label', m.toggleLabel);
    try { localStorage.setItem('c6-lang', lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('c6-lang'); } catch (e) {}
  var initial = saved || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (initial === 'en') apply('en');

  toggle.addEventListener('click', function () {
    apply(document.documentElement.lang === 'en' ? 'es' : 'en');
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
