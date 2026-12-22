'use strict';

const sources = [
  ['LangGraph','https://docs.langchain.com/oss/python/langgraph/persistence',
    'Configura un checkpointer y conserva el identificador del hilo. Al reanudarlo, registra qué nodos vuelven a llamar a las herramientas.',
    'Configure a checkpointer and keep the thread ID. Resume the thread and record which nodes invoke tools again.'],
  ['Dify','https://docs.dify.ai/en/cloud/use-dify/build/predefined-error-handling-logic',
    'Configura la ruta de error del nodo de escritura. Cuenta por separado los reintentos del nodo y las ejecuciones completas del flujo.',
    'Configure error handling on the write node. Count node retries separately from fresh workflow runs.'],
  ['CrewAI Flows','https://docs.crewai.com/v1.15.54/en/concepts/flows',
    'Guarda el estado con <code>@persist</code>. Comprueba qué método se ejecuta al recuperar el saldo y si se repiten las lecturas.',
    'Save flow state with <code>@persist</code>. Check which method runs when the balance is restored and whether it reads the inputs again.'],
  ['Open WebUI','https://docs.openwebui.com/features/extensibility/plugin/',
    'Registra las llamadas a las funciones de las herramientas y al servicio conectado. Al reintentar desde el chat, comprueba qué componente conserva el saldo.',
    'Log tool function calls and requests to the connected service. When retrying from chat, check which component retains the balance.']
];

module.exports = function recovery(es) {
  const t = (a,b) => es ? a : b;
  const rows = [
    [t('Leer ventas','Read sales'),0,t('4.500 €','€4,500')],
    [t('Leer gastos','Read expenses'),0,t('1.500 €','€1,500')],
    [t('Calcular saldo','Calculate balance'),0,t('3.000 €','€3,000')],
    [t('Guardar informe','Save report'),1,t('1 archivo','1 file')]
  ];
  return `
<p>${t('Imagina que revisas el saldo de una campaña y falla el último paso al guardar el informe. Entra una venta antes de que pulses «reintentar». Si el sistema vuelve a consultar los datos, el documento puede acabar con una cifra distinta de la que aprobaste.',
'Imagine approving a campaign balance just as the report fails to save. Another sale comes in before you hit retry. If the workflow reads the data again, the saved report could differ from the one you approved.')}</p>
<h2>${t('Cuatro pasos y cinco llamadas','Four steps and five calls')}</h2>
<p>${t('En Anachroni probamos el motor de Capibara6 con dos archivos CSV sintéticos. Dos tareas en paralelo leyeron las ventas (1.200, 1.800 y 1.500 €) y los gastos (300, 500 y 700 €). Tras calcular el saldo, forzamos un fallo justo antes de escribir el archivo. Pasado el plazo de reintento, ejecutamos un ciclo de recuperación.',
'At Anachroni we tested Capibara6 with two synthetic CSV files. Two parallel tasks read sales (€1,200, €1,800 and €1,500) and expenses (€300, €500 and €700). After calculating the balance, we forced a failure just before the file write. Once the retry delay elapsed, we ran one recovery cycle.')}</p>
<table><caption>${t('Llamadas por operación','Calls per operation')}</caption>
<thead><tr>${[t('Paso','Step'),t('Inicio','Initial'),t('Reintento','Retry'),t('Resultado','Result')].map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead>
<tbody>${rows.map(([name,count,result])=>'<tr><th scope="row">'+name+'</th><td>1</td><td>'+count+'</td><td>'+result+'</td></tr>').join('')}</tbody></table>
<p>${t('Solo se repitió la escritura. Comprobamos los contadores de las cuatro operaciones y leímos el archivo final para verificar que contenía el saldo original de 3.000 €.',
'Only the write ran again. We checked all four call counters and read the final file to verify that it contained the original €3,000 balance.')}</p>
<p class="note">${t('El plan estaba predefinido y el estado se mantuvo en memoria dentro del mismo proceso. La prueba no utilizó un modelo de lenguaje ni servicios remotos. La recuperación tras reiniciar el proceso queda pendiente.',
'We used a predefined plan with in-memory state in a single process, without a language model or remote services. Recovery after a process restart remains untested.')}</p>
<p><a href="${t('/automatizacion-ia/','/en/ai-automation/')}">${t('Ver la demostración de recuperación en 30 segundos','Watch the 30-second recovery demo in Spanish')}</a></p>
<h2>${t('Cómo plantear la prueba en otros sistemas','How to run the same check in other systems')}</h2>
<p>${t('Solo ejecutamos el caso en Capibara6. Estas propuestas se basan en la documentación oficial de cada proyecto. Para comparar los resultados, conserva los mismos datos y provoca el fallo en el mismo punto.',
'We ran the case only in Capibara6. These test suggestions draw on each project’s documentation. For comparable results, use identical inputs and inject the fault at the same point.')}</p>
${sources.map(([name,url,a,b])=>'<h3><a href="'+url+'">'+name+'</a></h3><p>'+t(a,b)+'</p>').join('\n')}
<h2>${t('¿Y si el servidor ya guardó el informe?','What if the server already saved the report?')}</h2>
<p>${t('Si se pierde la confirmación después de guardar, incluso un reintento limitado al último paso podría duplicar el informe. Contar llamadas ya no basta. Hay que comprobar qué se guardó en el destino.',
'If the acknowledgement is lost after the write, retrying just the last step could still create a duplicate. Call counts alone cannot tell you what the destination stored.')}</p>
<p>${t('La siguiente prueba consistirá en asignar una clave estable a cada campaña y versión, cortar la conexión tras guardar y repetir la petición con la misma clave. Para darla por superada deberá existir un único informe con el saldo aprobado y una referencia a la operación original.',
'Our next test will assign a stable key to each campaign and version, drop the connection after the write and retry with the same key. To pass, the destination must contain exactly one report with the approved balance and a reference to the original operation.')}</p>`;
};
