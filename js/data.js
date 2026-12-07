/* Philly 2050 Scoreboard: every goal, number, and source.
   Rules (see CLAUDE.md and METHODOLOGY.md):
   - Every number comes from a linked source. Never fill a gap from memory.
   - "checked" is the date a person last compared this entry to its sources.
   - English and Spanish for every user-facing field. */
window.SB_DATA = {
  meta: {
    checked: "2026-12-07",
    // Flip to true only after Net Impact Philadelphia and Disability Pride Pennsylvania
    // say yes to being named as pilot communities.
    pilotsConfirmed: false,
    pilots: ["Net Impact Philadelphia", "Disability Pride Pennsylvania"]
  },

  goals: [
    {
      id: "carbon-neutral-2050",
      fixTrack: "power_people",
      category: "citywide",
      title: { en: "Carbon neutral by 2050", es: "Carbono neutral para 2050" },
      goal: {
        en: "Philadelphia as a whole puts out no more climate pollution than it takes in by 2050, counted from 2006 levels.",
        es: "Filadelfia en su conjunto no emite más contaminación climática de la que absorbe para 2050, contando desde los niveles de 2006."
      },
      deadline: 2050,
      measures: [{
        kind: "reduction_pct", baseline: 0, baselineYear: 2006, target: 100, latest: 31, latestYear: 2022,
        label: { en: "Citywide emissions cut since 2006", es: "Reducción de emisiones en toda la ciudad desde 2006" }
      }],
      latestText: {
        en: "Citywide emissions were 31% below 2006 in 2022, the most recent inventory (published March 2025).",
        es: "En 2022, las emisiones de toda la ciudad estaban un 31% por debajo de 2006, según el inventario más reciente (publicado en marzo de 2025)."
      },
      citySays: {
        rating: "on_track",
        text: {
          en: "The Office of Sustainability's deputy director for climate solutions told WHYY the 2022 inventory shows the city is on track.",
          es: "La subdirectora de soluciones climáticas de la Oficina de Sostenibilidad dijo a WHYY que el inventario de 2022 muestra que la ciudad va bien encaminada."
        }
      },
      note: {
        en: "Carbon neutral means net zero, not literally zero, so a straight line to 100% is a rough guide. It is still the simplest fair test of pace.",
        es: "Carbono neutral significa cero neto, no literalmente cero, así que una línea recta hasta el 100% es una guía aproximada. Aun así, es la prueba justa más sencilla del ritmo."
      },
      why: {
        en: "This is the promise every other goal on this page adds up to. Buildings, cars, and the power grid all have to change for it to happen.",
        es: "Esta es la promesa a la que suman todas las demás metas de esta página. Para cumplirla tienen que cambiar los edificios, los autos y la red eléctrica."
      },
      leftBehind: {
        en: "Cutting pollution fast can mean new costs for heating, cooling, and getting around. Disabled Philadelphians who rely on powered medical equipment, home heat, or a car with a lift can pay first if the shift isn't planned with them.",
        es: "Reducir la contaminación rápido puede traer nuevos costos de calefacción, aire acondicionado y transporte. Las personas discapacitadas de Filadelfia que dependen de equipo médico eléctrico, de la calefacción en casa o de un auto con elevador pueden pagar primero si el cambio no se planifica con ellas."
      },
      possibilities: [
        { en: "Move faster than 2050, as some Councilmembers have asked, and pay for the extra speed.", es: "Ir más rápido que 2050, como han pedido algunos miembros del Concejo, y pagar por esa rapidez." },
        { en: "Keep 2050, but publish a yearly scorecard so residents can see the pace.", es: "Mantener 2050, pero publicar un informe anual para que los residentes vean el ritmo." },
        { en: "Put the hardest cuts first in the neighborhoods that breathe the worst air.", es: "Hacer los recortes más difíciles primero en los vecindarios que respiran el peor aire." }
      ],
      questions: [
        { en: "What would a carbon-neutral Philadelphia feel like on your block?", es: "¿Cómo se sentiría una Filadelfia carbono neutral en tu cuadra?" },
        { en: "Who should decide the order of the cuts?", es: "¿Quién debería decidir el orden de los recortes?" }
      ],
      atWork: {
        en: "Ask your employer for its own emissions number and a target year. If it has neither, offer to help start one.",
        es: "Pregunta a tu empleador cuál es su cifra de emisiones y su año meta. Si no tiene ninguna, ofrece ayudar a empezar."
      },
      sources: [
        { title: "City commits to carbon neutrality by 2050", publisher: "City of Philadelphia", date: "2021-01-15", url: "https://www.phila.gov/2021-01-15-city-commits-to-carbon-neutrality-by-2050-releases-climate-action-playbook-and-hires-first-chief-resilience-officer/" },
        { title: "Philadelphia Citywide Greenhouse Gas Inventory (2022 report)", publisher: "City of Philadelphia, Office of Sustainability", date: "2025-03-26", url: "https://www.phila.gov/documents/philadelphia-greenhouse-gas-inventory/" },
        { title: "Philly's carbon emissions have dropped. Here's what experts say should be next", publisher: "WHYY", date: "2025", url: "https://whyy.org/articles/philadelphia-carbon-emissions-report" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "city-buildings-emissions-2030",
      fixTrack: "design_access",
      category: "city_ops",
      title: { en: "City buildings: half the pollution by 2030", es: "Edificios de la Ciudad: la mitad de la contaminación para 2030" },
      goal: {
        en: "Cut climate pollution from City-owned buildings and streetlights 50% by 2030, compared with 2006.",
        es: "Reducir un 50% la contaminación climática de los edificios y el alumbrado público de la Ciudad para 2030, en comparación con 2006."
      },
      deadline: 2030,
      measures: [{
        kind: "reduction", baseline: 219306, baselineYear: 2006, target: 109653, latest: 112057, latestYear: 2024,
        unit: "MT CO2e",
        label: { en: "Metric tons of CO₂e from City buildings and streetlights", es: "Toneladas métricas de CO₂e de edificios y alumbrado de la Ciudad" }
      }],
      latestText: {
        en: "112,057 metric tons in 2024, a 49% cut from 2006. The 2030 goal is 109,653.",
        es: "112,057 toneladas métricas en 2024, una reducción del 49% desde 2006. La meta para 2030 es 109,653."
      },
      citySays: {
        rating: "on_track",
        text: { en: "The 2025 Municipal Energy Master Plan update rates this goal On Track.", es: "La actualización de 2025 del Plan Maestro de Energía Municipal califica esta meta como «en buen camino»." }
      },
      why: {
        en: "City government is one of the region's biggest energy users. When it cuts, taxpayers save money too: the City reports its energy bill fell to $34.2 million in 2024.",
        es: "El gobierno de la Ciudad es uno de los mayores consumidores de energía de la región. Cuando reduce, también ahorran los contribuyentes: la Ciudad informa que su factura de energía bajó a $34.2 millones en 2024."
      },
      leftBehind: {
        en: "Rec centers, libraries, and health centers are City buildings too. If upgrades close them for months, the residents who depend on them most for cooling, Wi-Fi, and care lose them first.",
        es: "Los centros recreativos, las bibliotecas y los centros de salud también son edificios de la Ciudad. Si las mejoras los cierran por meses, quienes más dependen de ellos para refrescarse, conectarse a internet y recibir atención los pierden primero."
      },
      possibilities: [
        { en: "Use the savings to fund accessibility repairs in the same buildings.", es: "Usar los ahorros para pagar reparaciones de accesibilidad en esos mismos edificios." },
        { en: "Schedule upgrades so no neighborhood loses its cooling site in summer.", es: "Programar las mejoras para que ningún vecindario pierda su centro para refrescarse en verano." },
        { en: "Publish each building's energy score so neighbors can track it.", es: "Publicar la calificación de energía de cada edificio para que los vecinos la sigan." }
      ],
      questions: [
        { en: "Which City building matters most in your neighborhood, and what does it need?", es: "¿Qué edificio de la Ciudad es el más importante en tu vecindario y qué necesita?" },
        { en: "Should savings stay in the building that earned them?", es: "¿Deberían los ahorros quedarse en el edificio que los generó?" }
      ],
      atWork: {
        en: "Find out whether your building reports to the City's energy benchmarking program, and ask facilities what its score is.",
        es: "Averigua si tu edificio reporta al programa de evaluación energética de la Ciudad y pregunta a mantenimiento cuál es su calificación."
      },
      sources: [
        { title: "Municipal Energy Master Plan: 2025 Update (progress table, p. 5)", publisher: "City of Philadelphia, Office of Sustainability", date: "2026-02-11", url: "https://www.phila.gov/media/20260210132149/OOS-municipal-energy-master-plan-update-2025.pdf" },
        { title: "The City has cut carbon emissions by 49%", publisher: "City of Philadelphia", date: "2026-02-11", url: "https://www.phila.gov/2026-02-11-the-city-has-cut-carbon-emissions-by-49-plus-more-highlights-from-the-2025-municipal-energy-master-plan-update/" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "city-energy-use-2030",
      fixTrack: "design_access",
      category: "city_ops",
      title: { en: "City government: 20% less energy by 2030", es: "Gobierno de la Ciudad: 20% menos energía para 2030" },
      goal: {
        en: "Cut the energy City buildings use 20% by 2030, compared with 2016. The City tracks electricity and heating separately.",
        es: "Reducir un 20% la energía que usan los edificios de la Ciudad para 2030, en comparación con 2016. La Ciudad mide la electricidad y la calefacción por separado."
      },
      deadline: 2030,
      measures: [
        {
          kind: "reduction", baseline: 281324, baselineYear: 2016, target: 228869, latest: 262134, latestYear: 2024, unit: "MWh",
          label: { en: "Electricity (weather-normalized MWh)", es: "Electricidad (MWh ajustados por clima)" }
        },
        {
          kind: "reduction", baseline: 828532, baselineYear: 2016, target: 662825, latest: 675742, latestYear: 2024, unit: "MMBtu",
          label: { en: "Heating fuel (weather-normalized MMBtu)", es: "Combustible para calefacción (MMBtu ajustados por clima)" }
        }
      ],
      latestText: {
        en: "Heating fell from 828,532 to 675,742 MMBtu (goal: 662,825). Electricity fell from 281,324 to 262,134 MWh (goal: 228,869). Both 2024.",
        es: "La calefacción bajó de 828,532 a 675,742 MMBtu (meta: 662,825). La electricidad bajó de 281,324 a 262,134 MWh (meta: 228,869). Ambas cifras de 2024."
      },
      citySays: {
        rating: "on_track",
        text: { en: "The 2025 update rates both electricity and heating On Track.", es: "La actualización de 2025 califica la electricidad y la calefacción como «en buen camino»." }
      },
      note: {
        en: "This is where our straight-line check and the City's rating disagree. Heating is nearly at goal, but electricity has covered about a third of the distance with more than half the time gone.",
        es: "Aquí nuestra prueba en línea recta y la calificación de la Ciudad no coinciden. La calefacción casi llega a la meta, pero la electricidad ha recorrido cerca de un tercio del camino con más de la mitad del tiempo ya pasado."
      },
      why: {
        en: "Energy you never use is the cheapest and cleanest kind, and it frees up money for services.",
        es: "La energía que no se usa es la más barata y limpia, y libera dinero para los servicios."
      },
      leftBehind: {
        en: "Saving energy by turning down heat, air conditioning, or elevator service makes public buildings harder for Disabled and older visitors to use.",
        es: "Ahorrar energía bajando la calefacción, el aire acondicionado o el servicio de elevadores hace que los edificios públicos sean más difíciles de usar para visitantes discapacitados y mayores."
      },
      possibilities: [
        { en: "Make comfort and elevator uptime part of how savings are counted.", es: "Incluir la comodidad y el funcionamiento de los elevadores en la forma de contar los ahorros." },
        { en: "Focus on the biggest electricity users first, since electricity is the lagging half.", es: "Empezar por los mayores consumidores de electricidad, ya que es la mitad que va atrasada." },
        { en: "Let building staff share in the savings they create.", es: "Dejar que el personal del edificio comparta los ahorros que genera." }
      ],
      questions: [
        { en: "Have you ever left a public building because it was too hot, too cold, or the elevator was out?", es: "¿Alguna vez saliste de un edificio público porque hacía demasiado calor, demasiado frío o el elevador no funcionaba?" },
        { en: "What should never be cut to save energy?", es: "¿Qué nunca debería recortarse para ahorrar energía?" }
      ],
      atWork: {
        en: "Ask facilities for your office's monthly electricity use, then pick one change (lighting schedules, computer sleep settings) and track it for three months.",
        es: "Pide a mantenimiento el consumo eléctrico mensual de tu oficina, elige un cambio (horarios de luces, modo de suspensión de computadoras) y síguelo por tres meses."
      },
      sources: [
        { title: "Municipal Energy Master Plan: 2025 Update (progress table, p. 5)", publisher: "City of Philadelphia, Office of Sustainability", date: "2026-02-11", url: "https://www.phila.gov/media/20260210132149/OOS-municipal-energy-master-plan-update-2025.pdf" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "city-renewables-2030",
      fixTrack: "power_people",
      category: "city_ops",
      title: { en: "City government: 100% renewable electricity by 2030", es: "Gobierno de la Ciudad: 100% electricidad renovable para 2030" },
      goal: {
        en: "Get all the electricity City government uses from renewable sources by 2030.",
        es: "Obtener de fuentes renovables toda la electricidad que usa el gobierno de la Ciudad para 2030."
      },
      deadline: 2030,
      measures: [{
        kind: "share", baseline: 6, baselineYear: 2016, target: 100, latest: 30, latestYear: 2024, unit: "%",
        label: { en: "Share of City electricity from renewables", es: "Porcentaje de la electricidad de la Ciudad de fuentes renovables" }
      }],
      latestText: {
        en: "30% in 2024, up from 6% in fiscal 2016, mostly from the 70-megawatt Adams Solar project. A second solar deal (Abes Run, 20 MW) is expected to add about 5% from late 2026.",
        es: "30% en 2024, frente al 6% del año fiscal 2016, sobre todo gracias al proyecto Adams Solar de 70 megavatios. Se espera que un segundo acuerdo solar (Abes Run, 20 MW) agregue cerca de un 5% desde finales de 2026."
      },
      citySays: {
        rating: "needs_improvement",
        text: { en: "The 2025 update rates this goal Needs Improvement.", es: "La actualización de 2025 califica esta meta como «necesita mejorar»." }
      },
      why: {
        en: "Clean power is what makes every other electric switch (buses, buildings, fleets) actually cut pollution.",
        es: "La energía limpia es lo que hace que cualquier otro cambio a electricidad (autobuses, edificios, flotas) reduzca de verdad la contaminación."
      },
      leftBehind: {
        en: "Big solar farms are built far from Philadelphia. Residents here, including Disabled people with high energy bills from medical equipment, may see none of the local jobs, savings, or cleaner air.",
        es: "Las grandes granjas solares se construyen lejos de Filadelfia. Los residentes de aquí, incluidas las personas discapacitadas con facturas altas por equipo médico, quizás no vean ninguno de los empleos, ahorros o aire más limpio."
      },
      possibilities: [
        { en: "Add solar on City rooftops and parking lots, with local hiring.", es: "Instalar paneles solares en techos y estacionamientos de la Ciudad, con contratación local." },
        { en: "Sign more large out-of-town deals, the fastest way to close the gap.", es: "Firmar más acuerdos grandes fuera de la ciudad, la forma más rápida de cerrar la brecha." },
        { en: "Pair City solar with battery backup at cooling and warming sites.", es: "Combinar la energía solar de la Ciudad con baterías de respaldo en los centros para refrescarse y calentarse." }
      ],
      questions: [
        { en: "Is it enough for clean power to be bought, or should some of it be built here?", es: "¿Basta con comprar energía limpia o una parte debería construirse aquí?" },
        { en: "Which buildings should keep the lights on in a blackout?", es: "¿Qué edificios deberían mantener las luces encendidas en un apagón?" }
      ],
      atWork: {
        en: "Ask whether your workplace buys renewable electricity, and what share. Many offices can switch suppliers with one form.",
        es: "Pregunta si tu lugar de trabajo compra electricidad renovable y en qué porcentaje. Muchas oficinas pueden cambiar de proveedor con un solo formulario."
      },
      sources: [
        { title: "Municipal Energy Master Plan: 2025 Update (pp. 5, 11–12)", publisher: "City of Philadelphia, Office of Sustainability", date: "2026-02-11", url: "https://www.phila.gov/media/20260210132149/OOS-municipal-energy-master-plan-update-2025.pdf" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "city-fleet-2030",
      fixTrack: "design_access",
      category: "city_ops",
      title: { en: "City vehicles: 45% less pollution by 2030", es: "Vehículos de la Ciudad: 45% menos contaminación para 2030" },
      goal: {
        en: "Cut pollution from the City's light- and medium-duty vehicles at least 45% by 2030, compared with 2019.",
        es: "Reducir al menos un 45% la contaminación de los vehículos livianos y medianos de la Ciudad para 2030, en comparación con 2019."
      },
      deadline: 2030,
      status: "cannot_check",
      statusReason: {
        en: "The City reports a 10% cut from 2019 but doesn't say which year that number is from, so we can't place it on the line yet.",
        es: "La Ciudad informa una reducción del 10% desde 2019, pero no dice de qué año es esa cifra, así que todavía no podemos ubicarla en la línea."
      },
      latestText: {
        en: "Down 10% from 2019 (year not stated). The City added 199 battery-electric vehicles to its fleet since 2021.",
        es: "Bajó un 10% desde 2019 (no se indica el año). La Ciudad agregó 199 vehículos eléctricos a batería a su flota desde 2021."
      },
      citySays: {
        rating: "on_track",
        text: { en: "The 2025 Climate Action Update calls this goal on track.", es: "La Actualización de Acción Climática de 2025 dice que esta meta va bien encaminada." }
      },
      why: {
        en: "City cars and trucks drive every neighborhood every day. Cleaner ones mean cleaner air on every block.",
        es: "Los autos y camiones de la Ciudad recorren todos los vecindarios todos los días. Si son más limpios, el aire es más limpio en cada cuadra."
      },
      leftBehind: {
        en: "Paratransit and accessible vans are often the last vehicles to go electric, and chargers can end up blocking curb ramps and accessible parking.",
        es: "Los vehículos de paratránsito y las camionetas accesibles suelen ser los últimos en pasar a eléctricos, y los cargadores pueden terminar bloqueando rampas y estacionamientos accesibles."
      },
      possibilities: [
        { en: "Put accessible vans near the front of the electric line, not the back.", es: "Poner las camionetas accesibles al principio de la fila para pasar a eléctricas, no al final." },
        { en: "Set an accessibility rule for where chargers can go on sidewalks.", es: "Crear una regla de accesibilidad sobre dónde se pueden poner cargadores en las aceras." },
        { en: "Report the fleet number every year with a date, so it can be checked.", es: "Informar la cifra de la flota cada año con fecha, para que se pueda verificar." }
      ],
      questions: [
        { en: "Where have you seen a charger or new curb get in the way?", es: "¿Dónde has visto un cargador o una acera nueva que estorba?" },
        { en: "Which City vehicles should go electric first?", es: "¿Qué vehículos de la Ciudad deberían pasar primero a eléctricos?" }
      ],
      atWork: {
        en: "If your workplace has vehicles, ask for a replacement plan with dates. If it doesn't, ask about a transit benefit instead of parking.",
        es: "Si tu lugar de trabajo tiene vehículos, pide un plan de reemplazo con fechas. Si no, pregunta por un beneficio de transporte público en lugar de estacionamiento."
      },
      sources: [
        { title: "2025 Climate Action Update (pp. 11–14)", publisher: "City of Philadelphia, Office of Sustainability", date: "2025-06-16", url: "https://www.phila.gov/media/20250613162209/Philadelphia-climate-action-update-2025.pdf" },
        { title: "City releases update on Philadelphia's climate actions and achievements", publisher: "City of Philadelphia", date: "2025-06-16", url: "https://www.phila.gov/2025-06-16-city-releases-update-on-philadelphias-climate-actions-and-achievements/" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "led-streetlights",
      fixTrack: "design_access",
      category: "city_ops",
      title: { en: "Every streetlight switched to LED", es: "Todo el alumbrado público cambiado a LED" },
      goal: {
        en: "Convert all of Philadelphia's City-owned streetlights to LED.",
        es: "Convertir a LED todo el alumbrado público de la Ciudad de Filadelfia."
      },
      deadline: 2025,
      status: "done",
      statusReason: {
        en: "Finished in October 2025.",
        es: "Terminado en octubre de 2025."
      },
      latestText: {
        en: "All 130,000 streetlights converted. The City reports 50% less streetlight energy, $8 million saved a year, and a 10% cut in City government's emissions.",
        es: "Se convirtieron las 130,000 luminarias. La Ciudad informa un 50% menos de energía en el alumbrado, $8 millones ahorrados al año y una reducción del 10% en las emisiones del gobierno de la Ciudad."
      },
      citySays: null,
      why: {
        en: "Proof that a big climate promise can be finished on time, and that it can pay for itself.",
        es: "Prueba de que una gran promesa climática se puede terminar a tiempo y puede pagarse sola."
      },
      leftBehind: {
        en: "Brighter, whiter light can be harder on people with light sensitivity, migraines, or some vision disabilities. Placement matters as much as wattage.",
        es: "Una luz más brillante y blanca puede afectar a personas con sensibilidad a la luz, migrañas o algunas discapacidades visuales. La ubicación importa tanto como la potencia."
      },
      possibilities: [
        { en: "Let residents report glare and dark spots on a simple form.", es: "Permitir que los residentes reporten deslumbramiento y zonas oscuras en un formulario sencillo." },
        { en: "Use the savings for the next project: sidewalks and curb ramps.", es: "Usar los ahorros para el próximo proyecto: aceras y rampas." },
        { en: "Tell the story of a finished goal to build trust for the hard ones.", es: "Contar la historia de una meta cumplida para generar confianza en las difíciles." }
      ],
      questions: [
        { en: "Did you notice the change on your street? Better or worse?", es: "¿Notaste el cambio en tu calle? ¿Mejor o peor?" },
        { en: "What should the next 'finish it on time' project be?", es: "¿Cuál debería ser el próximo proyecto de «terminarlo a tiempo»?" }
      ],
      atWork: {
        en: "Ask whether your building's lights are LED and on timers. It's often the fastest payback in any office.",
        es: "Pregunta si las luces de tu edificio son LED y tienen temporizadores. Suele ser la inversión que más rápido se recupera en cualquier oficina."
      },
      sources: [
        { title: "Municipal Energy Master Plan: 2025 Update (p. 6)", publisher: "City of Philadelphia, Office of Sustainability", date: "2026-02-11", url: "https://www.phila.gov/media/20260210132149/OOS-municipal-energy-master-plan-update-2025.pdf" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "tree-canopy-30",
      fixTrack: "design_access",
      category: "nature",
      title: { en: "30% tree canopy", es: "30% de cobertura de árboles" },
      goal: {
        en: "Grow Philadelphia's tree canopy from about 20% to 30%, with every neighborhood reaching 30%, by 2050.",
        es: "Aumentar la cobertura de árboles de Filadelfia de cerca del 20% al 30%, con cada vecindario llegando al 30%, para 2050."
      },
      deadline: 2050,
      status: "not_reported",
      statusReason: {
        en: "The last citywide canopy measurement is from 2018 (about 20%). Planting is reported, but canopy itself hasn't been measured since.",
        es: "La última medición de la cobertura en toda la ciudad es de 2018 (cerca del 20%). Se informa la siembra, pero la cobertura en sí no se ha medido desde entonces."
      },
      latestText: {
        en: "Canopy was about 20% in 2018, ranging from about 5% to 45% by neighborhood. 18,581 trees were planted from 2023 to 2025.",
        es: "La cobertura era de cerca del 20% en 2018, entre un 5% y un 45% según el vecindario. Se plantaron 18,581 árboles de 2023 a 2025."
      },
      citySays: null,
      note: {
        en: "Some coverage gives 2035 as the deadline. We use 2050, the benchmark in the City's own Philly Tree Plan analysis.",
        es: "Algunas noticias dan 2035 como fecha límite. Usamos 2050, el punto de referencia del propio análisis del Plan de Árboles de la Ciudad."
      },
      why: {
        en: "Shade is heat protection. Blocks with few trees can run many degrees hotter on the same afternoon.",
        es: "La sombra protege del calor. Las cuadras con pocos árboles pueden estar muchos grados más calientes la misma tarde."
      },
      leftBehind: {
        en: "Trees planted in narrow sidewalks can block wheelchair users and people who are blind, and roots can lift pavement. Shade has to come with a clear path.",
        es: "Los árboles plantados en aceras angostas pueden bloquear el paso de usuarios de silla de ruedas y personas ciegas, y las raíces pueden levantar el pavimento. La sombra tiene que venir con un paso libre."
      },
      possibilities: [
        { en: "Measure canopy again now, so the city knows if planting is outpacing loss.", es: "Medir la cobertura otra vez ahora, para saber si la siembra supera la pérdida." },
        { en: "Plant first where heat is worst and sidewalks are wide enough.", es: "Sembrar primero donde el calor es peor y las aceras son lo bastante anchas." },
        { en: "Pair every street-tree program with a sidewalk and curb-ramp fix.", es: "Combinar cada programa de árboles en la calle con arreglos de aceras y rampas." }
      ],
      questions: [
        { en: "Where is the hottest walk you take regularly?", es: "¿Cuál es la caminata más calurosa que haces con frecuencia?" },
        { en: "Who should take care of a street tree: the City, the neighbor, or both?", es: "¿Quién debería cuidar un árbol de la calle: la Ciudad, el vecino o ambos?" }
      ],
      atWork: {
        en: "Organize a team day with a local tree-planting group, and ask your employer to sponsor the trees.",
        es: "Organiza un día de equipo con un grupo local de siembra de árboles y pide a tu empleador que patrocine los árboles."
      },
      sources: [
        { title: "Philly Tree Plan Economic Impact Study (30% canopy by 2050 benchmark)", publisher: "City of Philadelphia", date: "2022-08-25", url: "https://www.phila.gov/media/20230227102735/Philly-Tree-Plan-EIS-08.25.2022-Final.pdf" },
        { title: "Philly has planted nearly 19,000 trees and counting as part of an ambitious plan", publisher: "The Philadelphia Inquirer", date: "2026-11-12", url: "https://www.inquirer.com/news/philadelphia/philly-tree-plan-progress-20261112.html" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "zero-waste-2035",
      fixTrack: "design_access",
      category: "waste",
      title: { en: "Zero Waste by 2035", es: "Cero basura para 2035" },
      goal: {
        en: "Stop sending waste to landfills and conventional incinerators by 2035: divert 90% through less waste, recycling, and composting.",
        es: "Dejar de enviar basura a rellenos sanitarios e incineradores convencionales para 2035: desviar el 90% con menos basura, reciclaje y compostaje."
      },
      deadline: 2035,
      status: "not_reported",
      statusReason: {
        en: "The last citywide diversion rate the City published is 50.3%, for 2017. The 2025 Climate Action Update lists the Zero Waste plan as pending publication.",
        es: "La última tasa de desvío de toda la ciudad que publicó la Ciudad es 50.3%, de 2017. La Actualización de Acción Climática de 2025 indica que el plan de Cero Basura está pendiente de publicación."
      },
      latestText: {
        en: "50.3% citywide diversion in 2017, the most recent citywide figure. On December 3, 2026, City Council unanimously approved trash contracts that leave out the Chester incinerator; the decision now goes to Mayor Parker. A Zero Waste and Circular Economy Act was also introduced in 2026.",
        es: "50.3% de desvío en toda la ciudad en 2017, la cifra más reciente. El 3 de diciembre de 2026, el Concejo aprobó por unanimidad contratos de basura que dejan fuera el incinerador de Chester; la decisión pasa ahora a la alcaldesa Parker. En 2026 también se presentó una Ley de Cero Basura y Economía Circular."
      },
      citySays: null,
      why: {
        en: "Landfills release methane, and trash burned in the region lands hardest on the neighborhoods nearby.",
        es: "Los rellenos sanitarios liberan metano, y la basura que se quema en la región afecta más a los vecindarios cercanos."
      },
      leftBehind: {
        en: "Heavy bins, far-away drop-off sites, and confusing sorting rules shut out Disabled and older residents. Zero waste only works if everyone can take part.",
        es: "Los botes pesados, los centros de entrega lejanos y las reglas de separación confusas dejan fuera a residentes discapacitados y mayores. Cero basura solo funciona si todos pueden participar."
      },
      possibilities: [
        { en: "Publish a new citywide diversion number every year.", es: "Publicar cada año una nueva tasa de desvío de toda la ciudad." },
        { en: "Offer curbside composting with accessible bins and assisted pickup.", es: "Ofrecer compostaje en la acera con botes accesibles y recolección asistida." },
        { en: "Focus on businesses, which make most of the city's waste.", es: "Enfocarse en los negocios, que generan la mayor parte de la basura de la ciudad." }
      ],
      questions: [
        { en: "What makes recycling hard where you live?", es: "¿Qué hace difícil reciclar donde vives?" },
        { en: "Is 2035 still realistic without a yearly number?", es: "¿Sigue siendo realista 2035 sin una cifra anual?" }
      ],
      atWork: {
        en: "Run a one-week trash audit at your office, then join the City's Zero Waste Partnership Program to report your rate.",
        es: "Haz una auditoría de basura de una semana en tu oficina y luego únete al Programa de Socios de Cero Basura de la Ciudad para reportar tu tasa."
      },
      sources: [
        { title: "Zero Waste and Litter Cabinet 2018 Progress Report (90% by 2035 goal)", publisher: "City of Philadelphia", date: "2018", url: "https://www.phila.gov/media/20190821130120/Zero-Waste-Litter-Progress-Report-2018.pdf" },
        { title: "Zero Waste and Litter Cabinet 2019 Progress Report (2017 diversion rate)", publisher: "City of Philadelphia", date: "2019", url: "https://www.phila.gov/media/20200109150118/Zero-Waste-Litter-Progress-Report-2019.pdf" },
        { title: "Philadelphia reports 50% diversion rate, ongoing zero waste progress", publisher: "Waste Dive", date: "2019", url: "https://www.wastedive.com/news/philadelphia-reports-50-diversion-rate-ongoing-zero-waste-progress/567932/" },
        { title: "2025 Climate Action Update (p. 16)", publisher: "City of Philadelphia, Office of Sustainability", date: "2025-06-16", url: "https://www.phila.gov/media/20250613162209/Philadelphia-climate-action-update-2025.pdf" },
        { title: "City announces Zero Waste initiative", publisher: "City of Philadelphia", date: "2026", url: "https://www.phila.gov/2026-10-08-city-of-philadelphia-announces-transformative-zero-waste-initiative-and-provides-an-update-on-the-municipal-solid-waste-contracts/" },
        { title: "Council approves deal without Chester incinerator", publisher: "PhillyVoice", date: "2026-12-04", url: "https://www.phillyvoice.com/philadelphia-city-council-approves-trash-contract-reworld-incinerator/" },
        { title: "Philadelphia City Council approves waste disposal bill, trashes incinerator contracts", publisher: "City & State Pennsylvania", date: "2026-12", url: "https://www.cityandstatepa.com/policy/2026/12/philadelphia-city-council-approves-waste-disposal-bill-trashes-incinerator-contracts/417558/" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "frequent-transit-2025",
      fixTrack: "life_without_car",
      category: "transport",
      title: { en: "More people near frequent transit", es: "Más personas cerca de transporte frecuente" },
      goal: {
        en: "Increase the number of residents who live within a quarter mile of frequent transit by 10% by 2025.",
        es: "Aumentar un 10% el número de residentes que viven a menos de un cuarto de milla de transporte frecuente para 2025."
      },
      deadline: 2025,
      status: "not_reported",
      statusReason: {
        en: "The deadline has passed and the City hasn't reported a number for this goal.",
        es: "La fecha límite ya pasó y la Ciudad no ha informado una cifra para esta meta."
      },
      latestText: {
        en: "No figure reported. The 2025 Climate Action Update lists the goal without progress.",
        es: "No hay cifra reportada. La Actualización de Acción Climática de 2025 menciona la meta sin avances."
      },
      citySays: null,
      why: {
        en: "A bus that comes every 10 minutes is the difference between transit you plan around and transit you can just use.",
        es: "Un autobús que pasa cada 10 minutos es la diferencia entre un transporte que hay que planificar y uno que simplemente se puede usar."
      },
      leftBehind: {
        en: "A stop a quarter mile away is only near if the sidewalk, curb ramps, and the stop itself are accessible, and the elevator at the station works.",
        es: "Una parada a un cuarto de milla solo está cerca si la acera, las rampas y la propia parada son accesibles, y si funciona el elevador de la estación."
      },
      possibilities: [
        { en: "Count only accessible stops toward this goal.", es: "Contar solo las paradas accesibles para esta meta." },
        { en: "Report the number every year with the Transit Access Plan.", es: "Informar la cifra cada año junto con el Plan de Acceso al Transporte." },
        { en: "Add bus frequency before adding new routes.", es: "Aumentar la frecuencia de los autobuses antes de agregar rutas nuevas." }
      ],
      questions: [
        { en: "How far is your nearest stop, really, door to door?", es: "¿Qué tan lejos está de verdad tu parada más cercana, de puerta a puerta?" },
        { en: "What makes a stop 'near' for you?", es: "¿Qué hace que una parada esté «cerca» para ti?" }
      ],
      atWork: {
        en: "Ask your employer for a pre-tax transit benefit, and share the SEPTA routes near your office in onboarding.",
        es: "Pide a tu empleador un beneficio de transporte antes de impuestos y comparte en la orientación las rutas de SEPTA cerca de tu oficina."
      },
      sources: [
        { title: "Climate Action Playbook: Executive Summary", publisher: "City of Philadelphia", date: "2021-01", url: "https://www.phila.gov/media/20210113125824/CAP-Executive-Summary_English.pdf" },
        { title: "2025 Climate Action Update (p. 11)", publisher: "City of Philadelphia, Office of Sustainability", date: "2025-06-16", url: "https://www.phila.gov/media/20250613162209/Philadelphia-climate-action-update-2025.pdf" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "vision-zero-2030",
      fixTrack: "life_without_car",
      category: "transport",
      title: { en: "Zero traffic deaths by 2030", es: "Cero muertes de tránsito para 2030" },
      goal: {
        en: "End traffic deaths on Philadelphia streets by 2030 (Vision Zero), a transportation goal in the City's Climate Action Playbook.",
        es: "Terminar con las muertes de tránsito en las calles de Filadelfia para 2030 (Visión Cero), una meta de transporte del Plan de Acción Climática de la Ciudad."
      },
      deadline: 2030,
      status: "cannot_check",
      statusReason: {
        en: "Deaths fell sharply in 2025, but a straight-line check needs the count from the year the goal was set. We'll add it from the Vision Zero reports.",
        es: "Las muertes bajaron mucho en 2025, pero una prueba en línea recta necesita la cifra del año en que se fijó la meta. La agregaremos de los informes de Visión Cero."
      },
      latestText: {
        en: "89 people were killed in crashes in 2025, down from 120 in 2024, a 26% drop and the biggest since Vision Zero began in 2016. Serious injuries rose 4%.",
        es: "89 personas murieron en choques en 2025, frente a 120 en 2024, una baja del 26% y la mayor desde que empezó Visión Cero en 2016. Las lesiones graves subieron un 4%."
      },
      latestYear: 2025,
      citySays: null,
      why: {
        en: "Safe streets are climate policy: people walk, roll, bike, and ride transit when the trip feels safe.",
        es: "Las calles seguras son política climática: la gente camina, se mueve en silla de ruedas, anda en bicicleta y usa el transporte público cuando el viaje se siente seguro."
      },
      leftBehind: {
        en: "People walking, rolling, and using mobility devices make up a growing share of those killed. Speed and street design hit them hardest.",
        es: "Las personas que caminan, se mueven en silla de ruedas o usan dispositivos de movilidad son una parte cada vez mayor de las víctimas. La velocidad y el diseño de las calles les afectan más."
      },
      possibilities: [
        { en: "Expand speed cameras where deaths are highest.", es: "Ampliar las cámaras de velocidad donde hay más muertes." },
        { en: "Rebuild the deadliest corridors for people walking and rolling first.", es: "Rediseñar primero los corredores más mortales para quienes caminan o usan silla de ruedas." },
        { en: "Count serious injuries alongside deaths, since injuries rose.", es: "Contar las lesiones graves junto con las muertes, ya que las lesiones subieron." }
      ],
      questions: [
        { en: "Which crossing near you feels dangerous, and why?", es: "¿Qué cruce cerca de ti se siente peligroso y por qué?" },
        { en: "What would make you choose walking or transit over driving?", es: "¿Qué haría que eligieras caminar o el transporte público en lugar de manejar?" }
      ],
      atWork: {
        en: "If your company has drivers, ask for a safe-driving policy and speed limiters. If it doesn't, ask it to sign on to Vision Zero.",
        es: "Si tu empresa tiene conductores, pide una política de manejo seguro y limitadores de velocidad. Si no, pide que se sume a Visión Cero."
      },
      sources: [
        { title: "Philadelphia traffic deaths fall 26 percent: Vision Zero report", publisher: "City of Philadelphia", date: "2026-11-02", url: "https://www.phila.gov/2026-11-02-philadelphia-traffic-deaths-fall-26-percent-vision-zero-report-shows-progress-towards-safer-streets/" },
        { title: "Philly traffic deaths were down 26% last year. Can it last?", publisher: "The Philadelphia Inquirer", date: "2026-11-03", url: "https://www.inquirer.com/transportation/philadelphia-traffic-crash-fatalities-decreased-walkers-cyclists-20261103.html" },
        { title: "Climate Action Playbook: Executive Summary", publisher: "City of Philadelphia", date: "2021-01", url: "https://www.phila.gov/media/20210113125824/CAP-Executive-Summary_English.pdf" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "clean-energy-jobs-2026",
      fixTrack: "plan_with_us",
      category: "jobs",
      title: { en: "10,000 clean energy jobs by 2026", es: "10,000 empleos de energía limpia para 2026" },
      goal: {
        en: "Create 10,000 jobs in energy efficiency and clean energy by 2026, through the Philadelphia Energy Authority.",
        es: "Crear 10,000 empleos en eficiencia energética y energía limpia para 2026, a través de la Autoridad de Energía de Filadelfia."
      },
      deadline: 2026,
      status: "not_reported",
      statusReason: {
        en: "The deadline is this year. The most recent count we found is from 2023.",
        es: "La fecha límite es este año. La cifra más reciente que encontramos es de 2023."
      },
      latestText: {
        en: "More than 7,600 clean energy jobs as of 2023, from more than $900 million in investment.",
        es: "Más de 7,600 empleos de energía limpia en 2023, gracias a más de $900 millones en inversión."
      },
      latestYear: 2023,
      citySays: null,
      why: {
        en: "Climate work is only fair if Philadelphians get the jobs it creates.",
        es: "El trabajo climático solo es justo si los filadelfianos obtienen los empleos que crea."
      },
      leftBehind: {
        en: "Disabled workers are often left out of trades training. Accessible apprenticeships and accommodations decide who gets these jobs.",
        es: "Los trabajadores discapacitados a menudo quedan fuera de la capacitación en oficios. Los aprendizajes accesibles y los ajustes razonables deciden quién obtiene estos empleos."
      },
      possibilities: [
        { en: "Report how many jobs went to Philadelphia residents, by neighborhood.", es: "Informar cuántos empleos fueron para residentes de Filadelfia, por vecindario." },
        { en: "Set an accessibility standard for City-funded training programs.", es: "Fijar un estándar de accesibilidad para los programas de capacitación financiados por la Ciudad." },
        { en: "Count desk jobs in clean energy too: planning, data, outreach.", es: "Contar también los empleos de oficina en energía limpia: planificación, datos, alcance comunitario." }
      ],
      questions: [
        { en: "What would it take for you, or someone you know, to get one of these jobs?", es: "¿Qué haría falta para que tú, o alguien que conoces, consiga uno de estos empleos?" },
        { en: "Should the goal count jobs, or good jobs?", es: "¿La meta debería contar empleos o buenos empleos?" }
      ],
      atWork: {
        en: "Ask your HR team whether climate roles are posted with accommodation information and to Disabled-led job boards.",
        es: "Pregunta a Recursos Humanos si los puestos climáticos se publican con información sobre ajustes razonables y en bolsas de trabajo dirigidas por personas discapacitadas."
      },
      sources: [
        { title: "2025 Climate Action Update (pp. 6, 9)", publisher: "City of Philadelphia, Office of Sustainability", date: "2025-06-16", url: "https://www.phila.gov/media/20250613162209/Philadelphia-climate-action-update-2025.pdf" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "fema-crs-2026",
      fixTrack: "alert_everyone",
      category: "resilience",
      title: { en: "Join FEMA's flood insurance discount program", es: "Unirse al programa de descuentos de seguro contra inundaciones de FEMA" },
      goal: {
        en: "Enter FEMA's Community Rating System by 2026, which can lower flood insurance costs for residents.",
        es: "Entrar al Sistema de Calificación Comunitaria de FEMA para 2026, lo que puede bajar el costo del seguro contra inundaciones para los residentes."
      },
      deadline: 2026,
      status: "not_reported",
      statusReason: {
        en: "Due this year. We haven't found a public update on whether the City has applied or been accepted.",
        es: "Vence este año. No encontramos una actualización pública sobre si la Ciudad ha solicitado o ha sido aceptada."
      },
      latestText: {
        en: "Listed as a goal in the 2025 Climate Action Update, with no progress reported.",
        es: "Aparece como meta en la Actualización de Acción Climática de 2025, sin avances reportados."
      },
      citySays: null,
      why: {
        en: "Flood insurance is expensive, and more blocks flood every year. A citywide discount helps renters and owners alike.",
        es: "El seguro contra inundaciones es caro, y cada año se inundan más cuadras. Un descuento en toda la ciudad ayuda tanto a inquilinos como a propietarios."
      },
      leftBehind: {
        en: "Disabled residents are more likely to live on fixed incomes and less likely to be able to evacuate quickly. Cheaper insurance and better flood planning matter most to them.",
        es: "Las personas discapacitadas tienen más probabilidades de vivir con ingresos fijos y menos posibilidades de evacuar rápido. Un seguro más barato y una mejor planificación ante inundaciones les importan más a ellas."
      },
      possibilities: [
        { en: "Publish the application timeline so residents can follow it.", es: "Publicar el calendario de la solicitud para que los residentes lo sigan." },
        { en: "Use the program's points for accessible evacuation planning.", es: "Usar los puntos del programa para planificar evacuaciones accesibles." },
        { en: "Tell renters, not just owners, what the discount means for them.", es: "Explicar a los inquilinos, no solo a los propietarios, qué significa el descuento para ellos." }
      ],
      questions: [
        { en: "Do you know if your block is in a flood zone?", es: "¿Sabes si tu cuadra está en una zona de inundación?" },
        { en: "Who would help you leave if water came in?", es: "¿Quién te ayudaría a salir si entrara el agua?" }
      ],
      atWork: {
        en: "Check whether your workplace has a flood plan that includes Disabled employees and visitors.",
        es: "Revisa si tu lugar de trabajo tiene un plan ante inundaciones que incluya a empleados y visitantes discapacitados."
      },
      sources: [
        { title: "2025 Climate Action Update (p. 24)", publisher: "City of Philadelphia, Office of Sustainability", date: "2025-06-16", url: "https://www.phila.gov/media/20250613162209/Philadelphia-climate-action-update-2025.pdf" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "resilience-plan-2027",
      fixTrack: "plan_with_us",
      category: "resilience",
      title: { en: "A new climate resilience plan by 2027", es: "Un nuevo plan de resiliencia climática para 2027" },
      goal: {
        en: "Update the City's climate resilience plan, Growing Stronger, by 2027.",
        es: "Actualizar el plan de resiliencia climática de la Ciudad, Growing Stronger, para 2027."
      },
      deadline: 2027,
      status: "in_progress",
      statusReason: {
        en: "Not due yet. Engagement is well under way: workshops in every planning district (February to May 2026) and a Community Climate Resilience Toolkit launched in November 2026.",
        es: "Todavía no vence. La participación avanza: talleres en cada distrito de planificación (de febrero a mayo de 2026) y un Kit Comunitario de Resiliencia Climática lanzado en noviembre de 2026."
      },
      latestText: {
        en: "The plan hasn't been released yet. On November 2, 2026, the City launched a Community Climate Resilience Toolkit, designed with feedback from more than 400 residents, so neighbors can gather and plan for extreme weather together.",
        es: "El plan aún no se ha publicado. El 2 de noviembre de 2026, la Ciudad lanzó un Kit Comunitario de Resiliencia Climática, diseñado con aportes de más de 400 residentes, para que los vecinos se reúnan y se preparen juntos ante el clima extremo."
      },
      citySays: null,
      why: {
        en: "This plan decides how Philadelphia prepares for hotter summers and wetter storms for the next decade.",
        es: "Este plan decide cómo se prepara Filadelfia para veranos más calurosos y tormentas más lluviosas durante la próxima década."
      },
      leftBehind: {
        en: "Resilience plans often treat Disabled people as a footnote. A plan written without them will fail them in the first heat wave or blackout.",
        es: "Los planes de resiliencia a menudo tratan a las personas discapacitadas como una nota al pie. Un plan escrito sin ellas les fallará en la primera ola de calor o el primer apagón."
      },
      possibilities: [
        { en: "Give Disabled residents a named seat in writing the plan.", es: "Dar a residentes discapacitados un lugar con nombre en la redacción del plan." },
        { en: "Include powered medical equipment users in blackout planning.", es: "Incluir a quienes usan equipo médico eléctrico en la planificación ante apagones." },
        { en: "Publish the draft in plain language and accessible formats.", es: "Publicar el borrador en lenguaje sencillo y en formatos accesibles." }
      ],
      questions: [
        { en: "What did the last heat wave or big storm teach you?", es: "¿Qué te enseñó la última ola de calor o la última gran tormenta?" },
        { en: "What one thing must this plan get right?", es: "¿Qué cosa debe hacer bien este plan, sí o sí?" }
      ],
      atWork: {
        en: "Ask your employer what happens to Disabled employees in a heat emergency or blackout, and help write the answer down.",
        es: "Pregunta a tu empleador qué pasa con los empleados discapacitados en una emergencia de calor o un apagón, y ayuda a escribir la respuesta."
      },
      sources: [
        { title: "2025 Climate Action Update (pp. 24, 27)", publisher: "City of Philadelphia, Office of Sustainability", date: "2025-06-16", url: "https://www.phila.gov/media/20250613162209/Philadelphia-climate-action-update-2025.pdf" },
        { title: "City releases update on Philadelphia's climate actions and achievements", publisher: "City of Philadelphia", date: "2025-06-16", url: "https://www.phila.gov/2025-06-16-city-releases-update-on-philadelphias-climate-actions-and-achievements/" },
        { title: "Your voice matters: join us for a Climate Ready workshop", publisher: "City of Philadelphia", date: "2026-02-12", url: "https://www.phila.gov/2026-02-12-your-voice-matters-join-us-for-a-climate-ready-workshop/" },
        { title: "Philadelphia launches Community Climate Resilience Toolkit", publisher: "City of Philadelphia", date: "2026-11-02", url: "https://www.phila.gov/2026-11-02-philadelphia-launches-community-climate-resilience-toolkit/" }
      ],
      checked: "2026-12-07"
    },

    {
      id: "eastwick-barrier-2027",
      fixTrack: "alert_everyone",
      category: "resilience",
      title: { en: "Eastwick flood barrier by 2027", es: "Barrera contra inundaciones de Eastwick para 2027" },
      goal: {
        en: "Finish the near-term flood barrier protecting Eastwick, one of Philadelphia's most flood-prone neighborhoods, by 2027.",
        es: "Terminar la barrera contra inundaciones a corto plazo que protege a Eastwick, uno de los vecindarios de Filadelfia más propensos a inundarse, para 2027."
      },
      deadline: 2027,
      status: "in_progress",
      statusReason: {
        en: "Not due yet. $2.2 million was secured, with design and construction set to start in spring 2025.",
        es: "Todavía no vence. Se aseguraron $2.2 millones, y el diseño y la construcción debían empezar en la primavera de 2025."
      },
      latestText: {
        en: "$2.2 million secured; design and construction starting spring 2025.",
        es: "$2.2 millones asegurados; diseño y construcción a partir de la primavera de 2025."
      },
      citySays: null,
      why: {
        en: "Eastwick residents have flooded again and again. This is the City's promise of near-term protection while longer-term fixes are planned.",
        es: "Los residentes de Eastwick se han inundado una y otra vez. Esta es la promesa de la Ciudad de una protección a corto plazo mientras se planifican soluciones de largo plazo."
      },
      leftBehind: {
        en: "During construction and in a flood, residents who can't climb stairs or drive need accessible routes out and a plan that names them.",
        es: "Durante la construcción y en una inundación, los residentes que no pueden subir escaleras o manejar necesitan rutas de salida accesibles y un plan que los tenga en cuenta."
      },
      possibilities: [
        { en: "Post construction updates in plain language at the rec center and online.", es: "Publicar avances de la obra en lenguaje sencillo en el centro recreativo y en línea." },
        { en: "Build an accessible evacuation route into the barrier design.", es: "Incluir una ruta de evacuación accesible en el diseño de la barrera." },
        { en: "Let Eastwick neighbors judge whether 'done' really means protected.", es: "Dejar que los vecinos de Eastwick juzguen si «terminado» significa de verdad protegido." }
      ],
      questions: [
        { en: "How should a neighborhood know a flood project is working?", es: "¿Cómo debería saber un vecindario que un proyecto contra inundaciones funciona?" },
        { en: "Who in your building would need help in a flood?", es: "¿Quién en tu edificio necesitaría ayuda en una inundación?" }
      ],
      atWork: {
        en: "Offer your skills (communications, engineering, finance) to an Eastwick community group.",
        es: "Ofrece tus habilidades (comunicaciones, ingeniería, finanzas) a un grupo comunitario de Eastwick."
      },
      sources: [
        { title: "2025 Climate Action Update (pp. 24–25, 27)", publisher: "City of Philadelphia, Office of Sustainability", date: "2025-06-16", url: "https://www.phila.gov/media/20250613162209/Philadelphia-climate-action-update-2025.pdf" }
      ],
      checked: "2026-12-07"
    }
  ]
};
