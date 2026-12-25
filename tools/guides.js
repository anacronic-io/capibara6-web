'use strict';
// Each example includes a visible limitation and an accessible text alternative.
const examples = [
  [1,
    ['agentes-ia','Agentes de IA en paralelo','¿Tengo que esperar para pedir otra tarea?',
    'Puedes encargar un informe de ventas y pedir un resumen del correo mientras se prepara. El panel de tareas muestra el avance de cada petición.',
    'Laura pide el informe trimestral para Marta. Mientras se genera el PDF, solicita un resumen de seis correos. Al final abre el plan del informe para ver qué herramientas intervinieron.',
    'Grabación de la interfaz con datos de ejemplo y envío por WhatsApp simulado.'],
    ['ai-agents','AI agents working in parallel','Can I start another task while a report runs?',
    'You can request a sales report and ask for an inbox summary while it runs. The task panel tracks each request separately.',
    'Laura requests a quarterly report for Marta. While the PDF is being prepared she asks for a summary of six emails. She then opens the report plan to inspect the tools used.',
    'Interface recording with sample data and simulated WhatsApp delivery.']],
  [2,
    ['importar-historial','Importar el historial de ChatGPT','¿Qué puedo revisar antes de importar?',
    'Capibara6 analiza el ZIP de ChatGPT y muestra las conversaciones y las preferencias detectadas. Puedes desmarcar las que no quieras guardar en la memoria.',
    'Lucía abre Integraciones y selecciona su archivo. La vista previa muestra cinco conversaciones y 18 mensajes. Descarta una de las seis preferencias y confirma las otras cinco.',
    'Grabación de prueba con historial ficticio e indexación simulada.'],
    ['import-history','Import ChatGPT history','What can I review before importing?',
    'Capibara6 reads a ChatGPT export ZIP and previews conversations and preferences. You can deselect preferences before adding them to memory.',
    'Lucía opens Integrations and chooses her archive. The preview shows five conversations and 18 messages. She deselects one of six preferences and confirms the remaining five.',
    'Test recording with fictional history and simulated indexing.']],
  [3,
    ['memoria-ia','Memoria de IA bajo tu control','¿Por qué recuerda mi idioma?',
    'La memoria conserva el origen de cada preferencia. Con cap6 memory why puedes consultar ese registro. Usa pin para fijar una preferencia y forget para quitarla.',
    'En esta prueba, Lucía guarda dos preferencias del archivo. Consulta el origen del español, fija el idioma y borra la regla de las viñetas. La siguiente consulta devuelve solo el idioma.',
    'Visor de una ejecución local con preferencias ficticias. Borrar una preferencia no elimina el historial original.'],
    ['ai-memory','Control your AI memory','Why does it remember my language?',
    'Memory records where each preference came from. Inspect it with cap6 memory why, keep it with pin or remove it with forget.',
    'In this test Lucía saves two preferences from her archive. She checks the origin of Spanish, pins the language and removes the bullet list rule. The next query returns only the language.',
    'Local execution viewer using sample preferences. Removing a preference does not delete the original history.']],
  [4,
    ['epistemic','Epistemic y la evaluación de fuentes','¿Qué ocurre si dos informes se contradicen?',
    'Epistemic distingue las afirmaciones de las pruebas que las respaldan. En modo estricto comprueba la autoridad y la independencia registradas de las fuentes antes de contar sus aportaciones.',
    'Un blog sin autoridad acreditada queda fuera. Dos fuentes independientes respaldan 120 pedidos. Otra registra 112. La evaluación cambia de respaldada a no concluyente. Hay que revisar la discrepancia.',
    'Visor de una ejecución local con fuentes ficticias y relaciones asignadas para la prueba. El resultado depende de las pruebas registradas.'],
    ['epistemic','How Epistemic evaluates evidence','What if two reports disagree?',
    'Epistemic separates claims from evidence. Strict mode checks the recorded authority and independence of sources before counting their contributions.',
    'A blog without verified authority is excluded. Two independent sources support 120 orders. Another reports 112. The assessment changes from supported to inconclusive, flagging the discrepancy for review.',
    'Local execution viewer with fictional sources and preset evidence relationships. Assessments depend on the evidence supplied.']],
  [5,
    ['automatizacion-ia','Automatización y recuperación de tareas','¿Hay que repetir todo el trabajo tras un fallo?',
    'El ejecutor puede reutilizar resultados finalizados al reanudar un plan. Así evita repetir los pasos que ya han terminado correctamente.',
    'Dos archivos CSV aportan 4.500 € de ventas y 1.500 € de gastos. El saldo es de 3.000 €. Provocamos un fallo de escritura. Al reanudar el plan solo se repite el paso que guarda el informe.',
    'Visor de una ejecución local con archivos de ejemplo y fallo provocado.'],
    ['ai-automation','Automation and task recovery','Does a failed step restart the whole job?',
    'When resuming a plan, the executor can reuse completed results. This avoids repeating steps that already succeeded.',
    'Two CSV files contain €4,500 of sales and €1,500 of costs. The balance is €3,000. We trigger a write failure. When the plan resumes, only the step that saves the report runs again.',
    'Local execution viewer with sample files and an intentional failure.']],
  [0,
    ['orquestacion-ia','Orquestación de modelos de IA','¿Cómo gestiona Capibara6 varias IA?',
    'Capibara6 es una plataforma de Anachroni que coordina modelos de lenguaje, agentes y herramientas de empresa. Puede utilizar proveedores en la nube y modelos locales según la configuración del despliegue.',
    'Para preparar un informe, el plan puede consultar el CRM, generar un documento y preparar su envío. Si un proveedor de IA deja de responder, la plataforma puede pasar al siguiente configurado. Si falla una herramienta, el plan registra el resultado del paso.',
    'Cambiar de modelo y reintentar una tarea son mecanismos distintos. El vídeo de recuperación muestra el segundo.'],
    ['ai-orchestration','AI model orchestration','How does Capibara6 manage multiple AI models?',
    'Capibara6 is an AI orchestration platform by Anachroni. It coordinates language models, agents and business tools across configured cloud providers and local deployments.',
    'A reporting plan can query the CRM, generate a document and prepare delivery. If a model provider stops responding, the platform can switch to the next configured provider. If a tool fails, the plan records the outcome of that step.',
    'Model fallback and task retries are different mechanisms. The recovery video demonstrates the latter.']]
];

module.exports = function generate({SITE, write, read, esc}) {
  const article = [null,
    ['recuperacion-tareas-ia','Si falla el último paso, ¿qué repite tu IA?', '',
     'Medimos qué pasos repite Capibara6 al fallar la escritura de un informe y proponemos cómo comprobarlo en LangGraph, Dify, CrewAI y Open WebUI.'],
    ['ai-workflow-recovery','When the last step fails, what does your AI retry?', '',
     'See which steps Capibara6 repeated after a report failed to save and how to test the same scenario in LangGraph, Dify, CrewAI and Open WebUI.']];
  const route = (row, i) => (i === 1 ? '/' : '/en/') + row[i][0] + '/';
  const maps = [], refs = [], menus = [];
  for (const i of [1,2]) {
    const es = i === 1, lang = es ? 'es' : 'en', other = es ? 'en' : 'es';
    const home = es ? '/' : '/en/';
    const links = (current) => [...examples].reverse().filter(row => row !== current).map(row =>
      '<a href="'+route(row,i)+'">'+esc(row[i][1])+'</a>').join('\n');
    menus[i] = '<h2>'+(es?'Cómo gestiona Capibara6 varias IA':'How Capibara6 manages multiple AI models')+'</h2><div class="guide-links">'+links()+'</div>';
    for (const row of [...examples,article]) {
      const isArticle = row === article;
      const related = row[0] === 0 || row[0] === 5
        ? '<a href="'+route(article,i)+'">'+esc(article[i][1])+'</a>\n' : '';
      const [id] = row, [,title,question,answer,story,note] = row[i];
      const path = route(row,i), url = SITE+path, alt = route(row,3-i);
      const locales = {es:SITE+route(row,1),en:SITE+route(row,2),'x-default':SITE+route(row,1)};
      const head = Object.entries(locales).map(([l,u]) => '<link rel="alternate" hreflang="'+l+'" href="'+u+'" />');
      maps.push('  <url>\n    <loc>'+url+'</loc>\n    '+head.join('\n    ').replaceAll('<link ','<xhtml:link ')+'\n  </url>');
      refs.push('- ['+title+']('+url+'): '+answer);
      const media = '/tour/demo-'+id;
      const image = SITE+(id ? media+'.jpg' : '/og-image.png');
      const graph = {'@context':'https://schema.org','@type':'WebPage',url,name:title,inLanguage:lang,
        description:answer,about:{'@id':SITE+'/#app',name:'Capibara6','@type':'SoftwareApplication'},
        publisher:{'@type':'Organization',name:'Anachroni',url:'https://anachroni.co/'}};
      if (isArticle) Object.assign(graph, {
        '@type':'TechArticle',headline:title,image,datePublished:'2026-12-22',author:graph.publisher
      });
      if (id) graph.mainEntity = {'@type':'VideoObject',name:title+' | Capibara6',description:story+' '+note,
        thumbnailUrl:image,contentUrl:SITE+media+'.mp4',duration:'PT30S',uploadDate:'2026-12-22T00:40:29Z',inLanguage:'es'};
      const video = id ? '<video aria-label="'+esc(title)+'" controls playsinline preload="none" poster="'+media+'.jpg" src="'+media+'.mp4"></video>' : '';
      const cta = es?'Solicitar demo':'Request a demo';
      write(path.slice(1)+'index.html', `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Capibara6</title>
<meta name="description" content="${esc(answer)}">
<link rel="canonical" href="${url}">
${head.join('\n')}
<meta property="og:title" content="${esc(title)} | Capibara6">
<meta property="og:description" content="${esc(answer)}">
<meta property="og:type" content="${isArticle?'article':'website'}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon-512.png"><link rel="stylesheet" href="/styles.css?v=4d347daa"><link rel="stylesheet" href="/guides.css">${isArticle?'<link rel="stylesheet" href="/recovery.css">':''}
<script type="application/ld+json">${JSON.stringify(graph,null,2)}</script>
</head><body><main class="guide">
<header><a href="${home}"><img width="38" height="38" src="/icon-512.png" alt=""> Capibara6</a>
<a href="${alt}" hreflang="${other}" lang="${other}">${es?'English':'Español'}</a></header>
<article><p class="label">ANACHRONI / ${isArticle?'22 · 12 · 2026':id?'DEMO 0'+id+' · 30 s · ES':(es?'PLATAFORMA':'PLATFORM')}</p>
<h1>${esc(title)}</h1>
${isArticle ? require('./recovery.js')(es) : `${video}
<h2>${esc(question)}</h2><p>${esc(answer)}</p>
<h2>${es?'Ejemplo paso a paso':'Step by step'}</h2><p>${esc(story)}</p>
<p class="note">${esc(note)}</p>`}
<a class="btn btn-primary" href="${home}#acceso">${cta}</a></article>
<nav><h2>${es?'Explora Capibara6':'Explore Capibara6'}</h2><div class="guide-links">${related}${links(row)}</div></nav>
</main></body></html>\n`);
    }
  }
  write('llms.txt',read('llms.txt').split('## Product guides')[0].trimEnd()+'\n\n## Product guides\n\n'+refs.join('\n')+'\n');
  return {menus, maps};
};
