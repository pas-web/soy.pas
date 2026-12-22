/* ═══════════════════════════════════════════════════════════════
   PAS · HORARIO Y FECHAS DEL CICLO · FUENTE ÚNICA
   La leen index.html, horarios.html, calendario.html y asistencia.html.
   Para cambiar una clase se edita SOLO este archivo.

   · Al empezar un semestre se agrega un ciclo a CICLOS; los anteriores
     se conservan para que Coordinación pueda consultar sus registros.
   · Cada clase: m materia · k nombre corto · cod clave · p profesor
     · c color (a–g) · o:1 si es optativa · s sesiones [día, inicio, fin].
   · `p` debe escribirse igual que en la hoja «Asistencia PAS».
   · 2027-1 sale de HORARIO_2027-1.xlsx. Donde sus dos hojas no
     coincidían, Eduardo Luna confirmó el 22 dic 2026: Edafología jueves
     13:00–14:00; Seminario de Titulación viernes 14:00–16:00; Diseño de
     Agroecosistemas viernes 10:00–12:00.
   · Fechas: calendario oficial UAQ 2027 (bachillerato y licenciatura).
   ═══════════════════════════════════════════════════════════════ */
const PAS = (() => {
  const DIAS = [["lun","Lunes"],["mar","Martes"],["mie","Miércoles"],["jue","Jueves"],["vie","Viernes"]];
  const CICLOS = [
    {id:"2026-2", desde:"2026-07-27", hasta:"2026-11-27", descansos:{},
     franja:{n:"Actividades Deportivas y Culturales", s:[["mar","11:30","13:00"],["jue","11:30","13:00"]]},
     sem:{
      "1":[
        {m:"Fundamentos de Bioquímica",cod:"4001",p:"Marcela Quiroz Sodi",c:"a",s:[["lun","12:00","14:00"],["mie","8:00","10:00"],["jue","7:00","9:00"]]},
        {m:"Zoología",cod:"4002",p:"Javier Alejandro Obregón Zúñiga",c:"b",s:[["mar","13:00","15:00"],["mie","10:00","12:00"],["jue","13:00","15:00"]]},
        {m:"Botánica",cod:"4003",p:"Judith Gabriela Luna Zúñiga",c:"c",s:[["lun","10:00","12:00"],["mar","9:00","11:00"],["vie","11:00","13:00"]]},
        {m:"Ecología Humana",cod:"4004",p:"Alma Rosa Moya Alvarado",c:"d",s:[["lun","8:00","10:00"],["mar","7:00","9:00"]]},
        {m:"Fundamentos de Biología Celular",cod:"4005",p:"Octavio Roldán Padrón",c:"e",s:[["lun","14:00","16:00"],["mie","12:00","14:00"]]},
        {m:"Fundamentos para el Desarrollo Comunitario",cod:"4006",p:"Mayra Juliana Chávez Alcalá",c:"f",s:[["jue","9:00","11:00"],["vie","9:00","11:00"]]}
      ],
      "3":[
        {m:"Estadística",cod:"4013",p:"Guillermo Abraham Peña Herrejón",c:"a",s:[["mie","8:00","10:00"],["jue","9:00","11:00"]]},
        {m:"Problemáticas y Perspectivas del Entorno Rural",cod:"4014",p:"Mayra Juliana Chávez Alcalá",c:"f",s:[["jue","7:00","9:00"],["vie","11:00","13:00"]]},
        {m:"Ecología",cod:"4015",p:"Javier Alejandro Obregón Zúñiga",c:"b",s:[["lun","10:00","12:00"],["mar","9:00","11:00"],["vie","9:00","11:00"]]},
        {m:"Conservación y Manejo de Recursos Naturales I",cod:"4016",p:"Judith Gabriela Luna Zúñiga",c:"c",s:[["lun","14:00","16:00"],["mie","12:00","14:00"],["vie","13:00","15:00"]]},
        {m:"Producción de No Rumiantes",cod:"4017",p:"Iván Gómez Sánchez",c:"e",s:[["lun","8:00","10:00"],["mar","13:00","15:00"],["mie","10:00","12:00"]]},
        {m:"Inglés I",cod:"4018",p:"Eugenio Arroyo Reséndiz",c:"d",s:[["jue","13:00","15:00"],["vie","7:00","9:00"]]}
      ],
      "5":[
        {m:"Gestión y Manejo de Proyectos",cod:"4025",p:"Eduardo Luna Sánchez",c:"a",s:[["jue","13:00","15:00"],["vie","7:00","9:00"]]},
        {m:"Legislación y Políticas Públicas",cod:"4026",p:"Carlos Alberto Murillo Cárdenas",c:"d",s:[["jue","7:00","9:00"],["jue","9:00","11:00"],["vie","9:00","11:00"]]},
        {m:"Servicios y Restauración Ambiental",cod:"4027",p:"Judith Gabriela Luna Zúñiga",c:"c",s:[["lun","12:00","14:00"],["mar","13:00","15:00"],["mie","9:00","11:00"]]},
        {m:"Manejo de Fauna Silvestre",cod:"4028",p:"Javier Alejandro Obregón Zúñiga",c:"b",s:[["lun","14:00","16:00"],["mie","12:00","14:00"],["vie","13:00","15:00"]]},
        {m:"Agricultura Protegida",cod:"4029",p:"Adán Mercado Luna",c:"f",s:[["mar","9:00","11:00"],["mie","7:00","9:00"],["vie","11:00","13:00"]]},
        {m:"Inglés III",cod:"4030",p:"Eduardo Alfaro Vázquez",c:"e",s:[["mar","7:00","9:00"],["mie","14:00","16:00"]]}
      ],
      "7":[
        {m:"Sistemas de Producción Familiar",cod:"4037",p:"Alan Joseph Mallozzi Rodríguez",c:"a",s:[["mie","10:00","12:00"],["vie","8:00","10:00"]]},
        {m:"Comercialización y Relaciones Estratégicas",cod:"4038",p:"Eduardo Amador Enríquez",c:"b",s:[["lun","8:00","10:00"],["mie","8:00","10:00"]]},
        {m:"Producción y Uso de Forrajes",cod:"4039",p:"Marcela Quiroz Sodi",c:"f",s:[["mar","13:00","15:00"],["mie","12:00","14:00"],["vie","10:00","12:00"]]},
        {m:"Manejo de Agostaderos, Áreas de Pastoreo y Silvopastoriles",cod:"4040",p:"Iván Gómez Sánchez",c:"e",s:[["lun","10:00","12:00"],["mar","9:00","11:00"],["jue","13:00","15:00"]]},
        {m:"Postcosecha y Procesamiento de Productos de Origen Vegetal",cod:"4041",p:"Alexandro Escobar Ortiz",c:"d",s:[["lun","12:00","14:00"],["mar","7:00","9:00"],["jue","7:00","9:00"]]},
        {m:"Procesamiento de Productos de Origen Animal",cod:"4042",p:"Iván Gómez Sánchez",c:"b",s:[["lun","14:00","16:00"],["mie","14:00","16:00"],["jue","9:00","11:00"]]}
      ]
     }},
    {id:"2027-1", desde:"2027-01-11", hasta:"2027-05-28",
     descansos:{
      "2027-02-01":"Día no laborable","2027-02-26":"Día no laborable","2027-03-15":"Día no laborable",
      "2027-03-22":"Vacaciones de primavera","2027-03-23":"Vacaciones de primavera","2027-03-24":"Vacaciones de primavera",
      "2027-03-25":"Vacaciones de primavera","2027-03-26":"Vacaciones de primavera","2027-03-29":"Vacaciones de primavera",
      "2027-03-30":"Vacaciones de primavera","2027-03-31":"Vacaciones de primavera","2027-04-01":"Vacaciones de primavera",
      "2027-04-02":"Vacaciones de primavera","2027-05-07":"Día no laborable","2027-05-10":"Día no laborable"},
     franja:{n:"Franja Libre", s:[["mar","11:00","13:00"],["jue","11:00","13:00"]]},
     sem:{
      "2":[
        {m:"Fisiología Vegetal",k:"Fisio\u00ADlogía",cod:"4007",p:"Judith Gabriela Luna Zúñiga",c:"c",s:[["lun","11:00","13:00"],["jue","9:00","11:00"],["vie","12:00","14:00"]]},
        {m:"Microbiología General",k:"Micro\u00ADbio.",cod:"4008",p:"Jonatan Martín Torres Olvera",c:"d",s:[["mie","15:00","17:00"],["jue","15:00","17:00"],["vie","15:00","17:00"]]},
        {m:"Edafología",k:"Edafo\u00ADlogía",cod:"4009",p:"Alexandro Escobar Ortiz",c:"e",s:[["mar","15:00","16:00"],["mie","13:00","15:00"],["jue","13:00","14:00"]]},
        {m:"Introducción a la Agricultura",k:"Agri\u00ADcultura",cod:"4010",p:"Marcela Quiroz Sodi",c:"b",s:[["lun","7:00","9:00"],["mar","9:00","11:00"],["mie","9:00","11:00"]]},
        {m:"Introducción a la Zootecnia",k:"Zoo\u00ADtecnia",cod:"4011",p:"Iván Gómez Sánchez",c:"f",s:[["lun","9:00","11:00"],["mar","7:00","9:00"],["mie","7:00","9:00"]]},
        {m:"Morfofisiología Animal",k:"Morfo\u00ADfis.",cod:"4012",p:"Iván Gómez Sánchez",c:"a",s:[["lun","13:00","15:00"],["mar","13:00","15:00"],["jue","7:00","9:00"]]}
      ],
      "4":[
        {m:"Diseño Experimental",k:"Diseño Exp.",cod:"4019",p:"Guillermo Abraham Peña Herrejón",c:"a",s:[["mar","13:00","14:00"],["mie","14:00","16:00"],["jue","9:00","10:00"]]},
        {m:"Conservación y Manejo de Recursos Naturales II",k:"Recursos Nat.",cod:"4020",p:"Javier Alejandro Obregón Zúñiga",c:"b",s:[["lun","8:00","10:00"],["mar","14:00","16:00"],["vie","9:00","11:00"]]},
        {m:"Sanidad Vegetal",k:"San. Vegetal",cod:"4021",p:"Octavio Roldán Padrón",c:"c",s:[["lun","13:00","15:00"],["mie","12:00","14:00"],["jue","13:00","15:00"]]},
        {m:"Sanidad Animal",k:"San. Animal",cod:"4022",p:"Iván Gómez Sánchez",c:"f",s:[["lun","11:00","13:00"],["mar","9:00","11:00"],["mie","9:00","11:00"]]},
        {m:"Producción de No Rumiantes",k:"No Rum.",cod:"4017",p:"Alan Joseph Mallozzi Rodríguez",c:"e",s:[["mar","7:00","9:00"],["jue","7:00","9:00"],["vie","13:00","15:00"]]},
        {m:"Inglés II",k:"Inglés II",cod:"4024",p:"Eduardo Alfaro Vázquez",c:"d",s:[["lun","10:00","11:00"],["jue","15:00","16:00"],["vie","11:00","13:00"]]}
      ],
      "6":[
        {m:"Administración de Agronegocios",k:"Agroneg.",cod:"4031",p:"Eduardo Amador Enríquez",c:"d",s:[["lun","8:00","10:00"],["mie","8:00","10:00"]]},
        {m:"Acompañamiento Participativo de Proyectos",k:"Acomp. Proy.",cod:"4032",p:"Mayra Juliana Chávez Alcalá",c:"f",s:[["jue","9:00","11:00"],["vie","9:00","11:00"]]},
        {m:"Manejo Integrado de Plagas",k:"Plagas",cod:"4033",p:"Javier Alejandro Obregón Zúñiga",c:"b",s:[["lun","10:00","12:00"],["mar","9:00","11:00"],["mie","14:00","16:00"]]},
        {m:"Manejo Forestal",k:"Forestal",cod:"4034",p:"Judith Gabriela Luna Zúñiga",c:"c",s:[["lun","14:00","16:00"],["mar","13:00","15:00"],["mie","10:00","12:00"]]},
        {m:"Olericultura",k:"Oleric.",cod:"4035",p:"Marcela Quiroz Sodi",c:"e",s:[["lun","12:00","14:00"],["mar","7:00","9:00"],["mie","12:00","14:00"]]},
        {m:"Métodos de Investigación",k:"Métodos",cod:"4036",p:"Eduardo Luna Sánchez",c:"a",s:[["jue","7:00","9:00"],["vie","7:00","9:00"]]}
      ],
      "8":[
        {m:"Seminario de Titulación",k:"Titula\u00ADción",cod:"4043",p:"Judith Gabriela Luna Zúñiga",c:"d",s:[["mar","9:00","11:00"],["vie","14:00","16:00"]]},
        {m:"Meliponicultura",k:"Melipon.",o:1,cod:"OPT1",p:"Javier Alejandro Obregón Zúñiga",c:"e",s:[["lun","13:00","15:00"],["jue","9:00","11:00"]]},
        {m:"Producción y Manejo Sustentable de Organismos Acuáticos",k:"Acuá\u00ADticos",o:1,cod:"OPT2",p:"Eugenio Arroyo Reséndiz",c:"a",s:[["lun","14:00","16:00"],["jue","7:00","9:00"]]},
        {m:"Enfermedades Infecciosas",k:"Enf. Infecc.",o:1,cod:"OPT3",p:"Iván Gómez Sánchez",c:"f",s:[["lun","7:00","9:00"],["mie","13:00","15:00"]]},
        {m:"Innovación y Desarrollo de Nuevos Productos Alimenticios",k:"Nuevos Prod.",o:1,cod:"OPT4",p:"Alexandro Escobar Ortiz",c:"g",s:[["mar","13:00","15:00"],["mie","11:00","13:00"]]},
        {m:"Diseño de Agroecosistemas",k:"Agro\u00ADecos.",o:1,cod:"OPT5",p:"Judith Gabriela Luna Zúñiga",c:"c",s:[["mie","8:00","10:00"],["vie","10:00","12:00"]]},
        {m:"Manejo Regenerativo de Ranchos",k:"Ranchos",o:1,cod:"OPT6",p:"Alan Joseph Mallozzi Rodríguez",c:"b",s:[["lun","9:00","11:00"],["vie","8:00","10:00"]]}
      ]
     }}
  ];

  /* Fechas clave que siguen (las muestran la portada y el calendario). */
  const FECHAS = [
    {d1:"2026-12-14", d2:"2026-12-31", t:"Vacaciones de invierno", cat:"vacaciones"},
    {d1:"2027-01-04", d2:"2027-01-08", t:"Reinscripciones para 2027-1", cat:"reinscripciones", hito:true},
    {d1:"2027-01-06", d2:"2027-02-05", t:"Registro de materias", cat:"registro_materias"},
    {d1:"2027-01-08", d2:null,         t:"Último día de captura de actas de ordinarios", cat:"captura_ordinarios"},
    {d1:"2027-01-11", d2:null,         t:"Inicio de clases del semestre 2027-1", cat:"inicio_clases", hito:true},
    {d1:"2027-01-11", d2:"2027-01-13", t:"Inscripción a exámenes de regularización y voluntarios*", cat:"insc_ex_reg_vol"},
    {d1:"2027-01-18", d2:"2027-01-29", t:"Exámenes de regularización", cat:"ex_regularizacion"},
    {d1:"2027-02-01", d2:null,         t:"Día no laborable", cat:"no_laborable"},
    {d1:"2027-02-05", d2:null,         t:"Último día de captura de actas de regularización", cat:"captura_regularizacion"},
    {d1:"2027-02-26", d2:null,         t:"Día no laborable", cat:"no_laborable"},
    {d1:"2027-03-15", d2:null,         t:"Día no laborable", cat:"no_laborable"},
    {d1:"2027-03-22", d2:"2027-04-02", t:"Vacaciones de primavera", cat:"vacaciones", hito:true},
    {d1:"2027-04-09", d2:null,         t:"Último día de baja total del semestre", cat:"baja_total", hito:true},
    {d1:"2027-05-03", d2:"2027-05-21", t:"Evaluación docente (contesta tu encuesta)", cat:"evaluacion_docente"},
    {d1:"2027-05-06", d2:"2027-05-07", t:"Consulta de listas finales", cat:"consulta_listas"},
    {d1:"2027-05-07", d2:null,         t:"Día no laborable", cat:"no_laborable"},
    {d1:"2027-05-10", d2:null,         t:"Día no laborable", cat:"no_laborable"},
    {d1:"2027-05-27", d2:"2027-05-28", t:"Inscripción a exámenes voluntarios*", cat:"insc_ex_vol"},
    {d1:"2027-05-28", d2:null,         t:"Fin de clases del semestre 2027-1", cat:"fin_clases", hito:true},
    {d1:"2027-05-31", d2:"2027-06-11", t:"Exámenes ordinarios", cat:"ex_ordinarios", hito:true},
    {d1:"2027-06-14", d2:null,         t:"Inicio de cursos de verano", cat:"cursos_verano"},
    {d1:"2027-06-18", d2:null,         t:"Último día de captura de actas de ordinarios", cat:"captura_ordinarios"},
    {d1:"2027-06-21", d2:"2027-07-02", t:"Reinscripciones para 2027-2", cat:"reinscripciones"},
    {d1:"2027-07-05", d2:"2027-07-16", t:"Vacaciones de verano", cat:"vacaciones"},
    {d1:"2027-07-26", d2:null,         t:"Inicio de clases del semestre 2027-2", cat:"inicio_clases", hito:true}
  ];

  const K = ["dom","lun","mar","mie","jue","vie","sab"];
  const iso = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const fecha = s => { const [y,m,d] = s.split("-").map(Number); return new Date(y,m-1,d); };
  const mas = (s,n) => { const d = fecha(s); d.setDate(d.getDate()+n); return iso(d); };
  const min = h => { const [a,b] = h.split(":").map(Number); return a*60+b; };
  /* El ciclo cuyas clases incluyen esa fecha, o null. */
  const cicloDe = f => CICLOS.find(c => f >= c.desde && f <= c.hasta) || null;
  /* El que conviene mostrar en esa fecha: el que corre, el siguiente o el último. */
  const vigente = f => cicloDe(f) || CICLOS.find(c => c.desde > f) || CICLOS[CICLOS.length-1];
  /* Sesiones de un grupo en un día de la semana, en orden; incluye la Franja. */
  function sesiones(ciclo, sem, dia, oculta){
    const out = [];
    (ciclo.sem[sem]||[]).forEach(cl => { if (oculta && oculta.includes(cl.cod)) return;
      cl.s.forEach(([d,ini,fin]) => { if (d === dia) out.push({...cl, ini, fin}); }); });
    ciclo.franja.s.forEach(([d,ini,fin]) => { if (d === dia) out.push({m:ciclo.franja.n, k:"Franja", cod:"", p:"", c:"dep", franja:true, ini, fin}); });
    return out.sort((a,b) => min(a.ini)-min(b.ini));
  }
  /* Preferencias de este teléfono: semestre y optativas que no cursa. */
  const lee = k => { try { return localStorage.getItem(k); } catch(e){ return null; } };
  const pon = (k,v) => { try { localStorage.setItem(k,v); } catch(e){} };
  function miSem(ciclo){ const [c,s] = (lee("pas.sem")||"").split("|"); return c === ciclo.id && ciclo.sem[s] ? s : ""; }
  function ponSem(ciclo, s){ pon("pas.sem", ciclo.id+"|"+s); }
  function ocultas(ciclo){ try { const o = JSON.parse(lee("pas.opt")); return o && o.c === ciclo.id && Array.isArray(o.l) ? o.l : []; } catch(e){ return []; } }
  function ponOcultas(ciclo, l){ pon("pas.opt", JSON.stringify({c:ciclo.id, l})); }
  return {DIAS, CICLOS, FECHAS, K, iso, fecha, mas, min, cicloDe, vigente, sesiones, miSem, ponSem, ocultas, ponOcultas};
})();
