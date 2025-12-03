import React, { useState, useMemo, useEffect } from 'react';
import { 
  BookOpen, 
  Brain, 
  Users, 
  Smile, 
  Target, 
  ChevronRight, 
  ChevronLeft, 
  Printer, 
  BarChart2, 
  CheckCircle,
  FileText,
  User,
  ClipboardList,
  MessageCircle,
  Info
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';

// --- DATA STRUCTURE (REFORMULATED FOR INTERVIEWER) ---
// Las preguntas ahora están redactadas para que la psicóloga se las haga al estudiante.

const DATA_MODEL = [
  {
    id: 'eje1',
    title: 'EJE 1 — Procesos Académicos y Cognitivos',
    icon: <Brain className="w-6 h-6" />,
    color: '#1e40af', 
    dimensions: [
      {
        name: 'Hábitos de estudio',
        questions: [
          '¿Evitas que las tareas se acumulen para no tener mucho que hacer en poco tiempo?',
          '¿Organizas tus espacios y materiales para facilitar el estudio?',
          '¿Mantienes una rutina de estudio estable durante la semana?'
        ]
      },
      {
        name: 'Gestión del tiempo',
        questions: [
          '¿Manejas bien el tiempo que tienes para responder a tus compromisos académicos?',
          '¿Programas metas diarias y semanales para cumplir con tus actividades?',
          '¿Distribuyes tus tiempos de estudio de manera equilibrada y realista?'
        ]
      },
      {
        name: 'Planificación académica',
        questions: [
          '¿Diseñas un plan de trabajo para cada materia según tus objetivos?',
          '¿Divides las tareas grandes en partes pequeñas para organizarlas mejor?',
          '¿Planificas tus semanas considerando fechas de entrega y parciales?'
        ]
      },
      {
        name: 'Estrategias de estudio',
        questions: [
          '¿Usas técnicas de memorización que te funcionen efectivamente?',
          '¿Tienes estrategias de estudio identificadas que favorecen tu aprendizaje?',
          '¿Seleccionas la estrategia adecuada según el tipo de tarea a realizar?'
        ]
      },
      {
        name: 'Lectura crítica y Comprensión',
        questions: [
          '¿Adaptas tu velocidad de lectura al tema y al tiempo disponible?',
          '¿Evalúas la intención del autor y la calidad de los argumentos en un texto?',
          '¿Identificas claramente las ideas principales y secundarias?'
        ]
      },
      {
        name: 'Pensamiento lógico y Resolución',
        questions: [
          '¿Relacionas los temas de clase con otros aprendizajes previos?',
          '¿Pruebas diferentes caminos para resolver un problema cuando se te dificulta?',
          '¿Sustentas tus ideas con razones claras cuando participas en clase?'
        ]
      },
      {
        name: 'Automonitoreo',
        questions: [
          '¿Reconoces tus dificultades como estudiante para poder mejorar?',
          '¿Revisas cómo te fue en cada actividad para saber qué necesitas ajustar?',
          '¿Evalúas tu desempeño periódicamente para ajustar tus estrategias?'
        ]
      }
    ]
  },
  {
    id: 'eje2',
    title: 'EJE 2 — Comunicación Académica y Expresiva',
    icon: <BookOpen className="w-6 h-6" />,
    color: '#0ea5e9', 
    dimensions: [
      {
        name: 'Escritura académica',
        questions: [
          '¿Tienes en cuenta las normas técnicas de presentación en tus trabajos?',
          '¿Haces correcciones previas para asegurar la calidad de tus escritos?',
          '¿Organizas tus ideas antes de escribir para garantizar coherencia?'
        ]
      },
      {
        name: 'Comunicación efectiva',
        questions: [
          '¿Te expresas de forma clara en conversaciones académicas?',
          '¿Escuchas con atención para responder adecuadamente a otros?',
          '¿Haces preguntas cuando no entiendes algo para asegurar claridad?'
        ]
      },
      {
        name: 'Comunicación persuasiva',
        questions: [
          '¿Expones tus ideas de manera que resulten convincentes?',
          '¿Justificas tus puntos de vista utilizando ejemplos o evidencias?',
          '¿Adaptas tu forma de comunicarte según el público?'
        ]
      },
      {
        name: 'Oratoria',
        questions: [
          '¿Manejas los nervios y expresas tus ideas claramente al exponer?',
          '¿Mantienes la calma durante una evaluación oral?',
          '¿Organizas tus presentaciones para transmitir seguridad?'
        ]
      }
    ]
  },
  {
    id: 'eje3',
    title: 'EJE 3 — Autogestión y Regulación Emocional',
    icon: <Smile className="w-6 h-6" />,
    color: '#10b981', 
    dimensions: [
      {
        name: 'Autocontrol y Regulación',
        questions: [
          '¿Evitas reaccionar impulsivamente frente a la carga académica?',
          '¿Identificas cuando pierdes el enfoque y logras volver a concentrarte?',
          '¿Regulas tus emociones para evitar que afecten tu desempeño?'
        ]
      },
      {
        name: 'Autodisciplina',
        questions: [
          '¿Cumples con tus compromisos académicos incluso con distracciones?',
          '¿Logras evitar que las distracciones te impidan cumplir tareas?',
          '¿Trabajas con constancia incluso cuando no tienes ganas?'
        ]
      },
      {
        name: 'Manejo de Frustración y Ansiedad',
        questions: [
          '¿Mantienes la calma si no obtienes los resultados esperados?',
          '¿Aprendes de tus errores en lugar de desmotivarte?',
          '¿Usas estrategias para manejar la ansiedad por tus estudios?'
        ]
      },
      {
        name: 'Resiliencia y Autoconocimiento',
        questions: [
          '¿Sigues adelante incluso si las cosas no salen como querías?',
          '¿Transformas los obstáculos en oportunidades de aprendizaje?',
          '¿Identificas claramente tus fortalezas y debilidades académicas?'
        ]
      }
    ]
  },
  {
    id: 'eje4',
    title: 'EJE 4 — Habilidades Sociales y Relacionales',
    icon: <Users className="w-6 h-6" />,
    color: '#f59e0b', 
    dimensions: [
      {
        name: 'Integración y Trabajo en Equipo',
        questions: [
          '¿Te integras fácilmente en grupos de trabajo?',
          '¿Te adaptas bien a diferentes dinámicas grupales?',
          '¿Escuchas y valoras las opiniones de tus compañeros?'
        ]
      },
      {
        name: 'Liderazgo colaborativo',
        questions: [
          '¿Ayudas a coordinar tareas cuando el grupo lo necesita?',
          '¿Promueves acuerdos y decisiones constructivas?',
          '¿Motivas a otros compañeros a participar y aportar?'
        ]
      },
      {
        name: 'Empatía',
        questions: [
          '¿Escuchas activamente tratando de comprender a los demás?',
          '¿Respetas los diferentes puntos de vista en discusiones?',
          '¿Cuidas tus palabras para no afectar negativamente a otros?'
        ]
      }
    ]
  },
  {
    id: 'eje5',
    title: 'EJE 5 — Motivación y Proyecto de Vida',
    icon: <Target className="w-6 h-6" />,
    color: '#8b5cf6', 
    dimensions: [
      {
        name: 'Motivación e Iniciativa',
        questions: [
          '¿Te sientes motivado y encuentras sentido a lo que estudias?',
          '¿Tomas la iniciativa para resolver tus dudas académicas?',
          '¿Propones ideas nuevas en clase o proyectos?'
        ]
      },
      {
        name: 'Talento y Vocación',
        questions: [
          '¿Usas tus talentos conscientemente para potenciar tus habilidades?',
          '¿Sientes que la carrera que elegiste es afín a lo que te gusta?',
          '¿Tienes convicción de que acertaste en la elección de carrera?'
        ]
      },
      {
        name: 'Proyecto de vida',
        questions: [
          '¿Tienes claro cómo tus estudios aportan a tus metas personales?',
          '¿Tomas decisiones académicas basadas en tu proyecto de vida?',
          '¿Te planteas metas a mediano y largo plazo?'
        ]
      }
    ]
  }
];

const LIKERT_SCALE = [
  { value: 1, label: 'Nunca / Casi Nunca', colorClass: 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' },
  { value: 2, label: 'A veces', colorClass: 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100' },
  { value: 3, label: 'Casi Siempre / Siempre', colorClass: 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' }
];

export default function App() {
  const [step, setStep] = useState<'info' | 'assessment' | 'results'>('info');
  const [currentAxisIndex, setCurrentAxisIndex] = useState(0);
  
  const [studentInfo, setStudentInfo] = useState({
    name: '',
    id: '',
    program: '',
    semester: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [workPlan, setWorkPlan] = useState('');

  // --- ACTIONS ---

  const handleStart = () => {
    if (studentInfo.name && studentInfo.program) {
      setStep('assessment');
    } else {
      alert("Por favor completa al menos el Nombre y Programa del estudiante.");
    }
  };

  const handleAnswer = (dimensionName: string, qIndex: number, value: number) => {
    const key = `${dimensionName}-${qIndex}`;
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handlePrint = () => {
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const isCurrentAxisComplete = useMemo(() => {
    const currentAxis = DATA_MODEL[currentAxisIndex];
    for (const dim of currentAxis.dimensions) {
      for (let i = 0; i < dim.questions.length; i++) {
        if (!answers[`${dim.name}-${i}`]) return false;
      }
    }
    return true;
  }, [answers, currentAxisIndex]);

  const handleNextAxis = () => {
    if (currentAxisIndex < DATA_MODEL.length - 1) {
      setCurrentAxisIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      setStep('results');
      window.scrollTo(0, 0);
    }
  };

  const handlePrevAxis = () => {
    if (currentAxisIndex > 0) {
      setCurrentAxisIndex(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  // --- RESULTS CALCULATION ---
  const results = useMemo(() => {
    if (step !== 'results') return null;

    const dimensionScores: Record<string, { score: number, axis: string }> = {};
    
    const axisScores = DATA_MODEL.map(axis => {
      let totalScore = 0;
      let count = 0;

      axis.dimensions.forEach(dim => {
        let dimScore = 0;
        dim.questions.forEach((_, idx) => {
          dimScore += answers[`${dim.name}-${idx}`] || 0;
        });
        const dimAvg = dimScore / dim.questions.length;
        dimensionScores[dim.name] = { score: dimAvg, axis: axis.title };
        
        totalScore += dimAvg;
        count++;
      });

      return {
        subject: axis.title.split('—')[1].trim(),
        fullTitle: axis.title,
        A: parseFloat((totalScore / count).toFixed(2)),
        fullMark: 3
      };
    });

    return { axisScores, dimensionScores };
  }, [answers, step]);

  // --- VIEW: INFO ---
  if (step === 'info') {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
        <header className="bg-[#003B5C] text-white p-6 shadow-md">
          <div className="max-w-4xl mx-auto flex items-center gap-3">
            <Brain className="w-8 h-8 text-[#D4AF37]" />
            <div>
              <h1 className="text-2xl font-bold">Evaluación Psicopedagógica</h1>
              <p className="text-[#D4AF37] text-sm opacity-90">Herramienta para Profesionales - Universidad de La Sabana</p>
            </div>
          </div>
        </header>

        <main className="max-w-xl mx-auto mt-12 p-8 bg-white rounded-xl shadow-lg border border-slate-100">
          <h2 className="text-xl font-bold mb-6 text-[#003B5C] flex items-center gap-2">
            <User className="w-5 h-5" />
            Datos de la Sesión
          </h2>
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Nombre del Estudiante</label>
              <input 
                type="text" 
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                value={studentInfo.name}
                onChange={e => setStudentInfo({...studentInfo, name: e.target.value})}
                placeholder="Nombre completo"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">ID / Código</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                  value={studentInfo.id}
                  onChange={e => setStudentInfo({...studentInfo, id: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Semestre</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                  value={studentInfo.semester}
                  onChange={e => setStudentInfo({...studentInfo, semester: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Programa Académico</label>
              <input 
                type="text" 
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                value={studentInfo.program}
                onChange={e => setStudentInfo({...studentInfo, program: e.target.value})}
                placeholder="Ej. Medicina, Psicología..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Fecha</label>
              <input 
                type="date" 
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                value={studentInfo.date}
                onChange={e => setStudentInfo({...studentInfo, date: e.target.value})}
              />
            </div>
          </div>

          <button 
            onClick={handleStart}
            className="w-full mt-8 bg-[#003B5C] hover:bg-[#002a42] text-white font-bold py-3 px-6 rounded-lg transition-all shadow-md flex items-center justify-center gap-2 transform active:scale-95"
          >
            Comenzar Entrevista
            <ChevronRight className="w-5 h-5" />
          </button>
        </main>
      </div>
    );
  }

  // --- VIEW: ASSESSMENT ---
  if (step === 'assessment') {
    const axis = DATA_MODEL[currentAxisIndex];
    const progress = ((currentAxisIndex) / DATA_MODEL.length) * 100;

    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-24">
        {/* Sticky Header */}
        <div className="bg-white shadow-sm sticky top-0 z-20 border-b border-slate-200">
           <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
             <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-full bg-blue-100 text-[#003B5C] flex items-center justify-center font-bold text-xs">
                 {studentInfo.name.charAt(0)}
               </div>
               <div className="text-sm">
                 <p className="font-bold text-[#003B5C] leading-tight">{studentInfo.name}</p>
                 <p className="text-xs text-slate-500">{studentInfo.program}</p>
               </div>
             </div>
             <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
               Eje {currentAxisIndex + 1} de {DATA_MODEL.length}
             </div>
           </div>
           <div className="h-1 bg-slate-100 w-full">
             <div className="h-full bg-[#D4AF37] transition-all duration-500 ease-out" style={{ width: `${progress + (100/DATA_MODEL.length)/2}%` }}></div>
           </div>
        </div>

        <main className="max-w-4xl mx-auto mt-8 px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-lg bg-white shadow-sm text-[#003B5C] border border-slate-100">
              {axis.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#003B5C]">{axis.title}</h2>
              <p className="text-slate-500 text-sm">Realiza las siguientes preguntas al estudiante:</p>
            </div>
          </div>

          <div className="space-y-8">
            {axis.dimensions.map((dim, dimIdx) => (
              <div key={dimIdx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/60">
                <h3 className="text-lg font-bold text-slate-800 mb-6 pb-2 border-b border-slate-100 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-[#D4AF37]" />
                  {dim.name}
                </h3>
                <div className="space-y-8">
                  {dim.questions.map((q, qIdx) => {
                    const ansKey = `${dim.name}-${qIdx}`;
                    const currentVal = answers[ansKey];
                    return (
                      <div key={qIdx} className="group">
                        <p className="text-slate-700 font-medium text-lg mb-3 leading-snug">
                          {q}
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                          {LIKERT_SCALE.map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => handleAnswer(dim.name, qIdx, opt.value)}
                              className={`
                                py-3 px-2 rounded-lg text-sm font-semibold transition-all border
                                flex flex-col items-center justify-center gap-1
                                ${currentVal === opt.value 
                                  ? opt.colorClass + ' ring-2 ring-offset-1 ring-[#003B5C]/30 shadow-md transform scale-[1.02]' 
                                  : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50 hover:border-slate-300'}
                              `}
                            >
                              <span className={currentVal === opt.value ? 'scale-110' : ''}>
                                {/* FIXED: Translated text to Spanish */}
                                {opt.value === 1 && 'Por Mejorar'} 
                                {opt.value === 2 && 'En Proceso'}
                                {opt.value === 3 && 'Consolidado'}
                                
                                {opt.value === 1 && <span className="block text-xs font-normal opacity-75">Nunca / Casi Nunca</span>}
                                {opt.value === 2 && <span className="block text-xs font-normal opacity-75">A veces</span>}
                                {opt.value === 3 && <span className="block text-xs font-normal opacity-75">Siempre</span>}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-between items-center bg-white p-4 rounded-xl shadow-lg border border-slate-100 sticky bottom-4 z-30">
            <button
              onClick={handlePrevAxis}
              disabled={currentAxisIndex === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                currentAxisIndex === 0 
                  ? 'text-slate-300 cursor-not-allowed' 
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Anterior
            </button>
            
            <button
              onClick={handleNextAxis}
              disabled={!isCurrentAxisComplete}
              className={`flex items-center gap-2 px-8 py-3 rounded-lg font-bold shadow-md transition-all ${
                !isCurrentAxisComplete
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-[#003B5C] text-white hover:bg-[#002a42] hover:shadow-lg transform hover:-translate-y-0.5'
              }`}
            >
              {currentAxisIndex === DATA_MODEL.length - 1 ? 'Finalizar y Ver Perfil' : 'Siguiente Eje'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </main>
      </div>
    );
  }

  // --- VIEW: RESULTS (PRINTABLE) ---
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-20 print:bg-white print:p-0 print:m-0">
      
      {/* Print Header */}
      <div className="hidden print:block mb-6 border-b-2 border-[#003B5C] pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-[#003B5C]">Informe de Perfil Psicopedagógico</h1>
            <p className="text-sm text-slate-500">Dirección Central de Estudiantes • Universidad de La Sabana</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Generado el: {new Date().toLocaleDateString()}</p>
          </div>
        </div>
        
        <div className="mt-6 bg-slate-50 p-4 rounded-lg border border-slate-200 grid grid-cols-2 gap-4 text-sm">
          <div><span className="font-bold text-[#003B5C]">Estudiante:</span> {studentInfo.name}</div>
          <div><span className="font-bold text-[#003B5C]">ID:</span> {studentInfo.id}</div>
          <div><span className="font-bold text-[#003B5C]">Programa:</span> {studentInfo.program}</div>
          <div><span className="font-bold text-[#003B5C]">Semestre:</span> {studentInfo.semester}</div>
        </div>
      </div>

      {/* Screen Header */}
      <header className="bg-[#003B5C] text-white p-4 shadow-md print:hidden sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-6 h-6 text-[#D4AF37]" />
            <span className="font-bold text-lg">Resultados del Perfil</span>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="text-xs text-right hidden sm:block opacity-80 leading-tight">
               <p>Para guardar:</p>
               <p>Elige "Guardar como PDF" en destino</p>
             </div>
             <button 
               onClick={handlePrint}
               className="bg-[#D4AF37] text-[#003B5C] font-bold px-4 py-2 rounded shadow-lg hover:bg-yellow-400 transition-colors flex items-center gap-2 active:scale-95"
             >
               <Printer className="w-5 h-5" /> 
               Descargar PDF
             </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto mt-8 px-4 print:mt-0 print:px-0 grid grid-cols-1 lg:grid-cols-3 gap-8 print:block print:space-y-8">
        
        {/* Radar Chart Section */}
        <div className="lg:col-span-1 print:break-inside-avoid print:mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 print:border print:border-slate-300">
            <h3 className="text-lg font-bold text-[#003B5C] mb-4 text-center">Mapa de Habilidades</h3>
            <div className="h-64 w-full print:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={results?.axisScores}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11, fontWeight: 'bold' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 3]} tick={false} />
                  <Radar
                    name="Estudiante"
                    dataKey="A"
                    stroke="#003B5C"
                    fill="#003B5C"
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4 p-4 bg-blue-50 rounded-lg text-sm text-slate-700 print:bg-transparent print:border print:border-slate-200">
              <p className="font-bold text-[#003B5C] mb-1">Convención:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li><span className="font-semibold text-green-700">2.6 - 3.0:</span> Consolidado (Fortaleza)</li>
                <li><span className="font-semibold text-yellow-600">1.8 - 2.5:</span> En Proceso (Desarrollo)</li>
                <li><span className="font-semibold text-red-600">1.0 - 1.7:</span> Por Mejorar (Prioritario)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Detailed Scores */}
        <div className="lg:col-span-2 print:col-span-3 print:mt-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 print:border-none print:shadow-none print:p-0">
            <h3 className="text-xl font-bold text-[#003B5C] mb-6 print:mb-4 border-b pb-2">Detalle por Dimensiones</h3>
            
            <div className="space-y-8 print:space-y-6">
              {DATA_MODEL.map((axis) => (
                <div key={axis.id} className="break-inside-avoid">
                  <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <span className="text-[#003B5C] print:hidden">{axis.icon}</span>
                    {axis.title}
                  </h4>
                  <div className="grid gap-2 print:grid-cols-2">
                    {axis.dimensions.map((dim) => {
                      const score = results?.dimensionScores[dim.name]?.score || 0;
                      let colorClass = 'bg-red-500';
                      let statusText = 'Por mejorar';
                      let textClass = 'text-red-700';

                      if (score > 1.7) { colorClass = 'bg-yellow-400'; statusText = 'En proceso'; textClass='text-yellow-700'; }
                      if (score > 2.5) { colorClass = 'bg-green-600'; statusText = 'Consolidado'; textClass='text-green-700'; }

                      return (
                        <div key={dim.name} className="flex items-center gap-3 text-sm p-2 rounded-lg bg-slate-50 print:bg-white print:border print:border-slate-200">
                          <div className="flex-1 font-medium text-slate-700">
                            {dim.name}
                          </div>
                          
                          {/* Visual Bar for Screen */}
                          <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden print:hidden">
                            <div className={`h-full ${colorClass}`} style={{ width: `${(score / 3) * 100}%` }}></div>
                          </div>
                          
                          {/* Text for Print/Screen */}
                          <div className={`w-24 text-right font-bold text-xs uppercase ${textClass}`}>
                            {statusText}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Work Plan Section */}
      <div className="max-w-6xl mx-auto mt-8 px-4 print:px-0 break-inside-avoid">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 print:border print:border-slate-300">
          <div className="flex items-center gap-2 mb-4 text-[#003B5C]">
            <ClipboardList className="w-6 h-6" />
            <h3 className="text-xl font-bold">Plan de Trabajo y Acuerdos</h3>
          </div>
          
          <div className="print:hidden mb-2 text-sm text-slate-500">
            Escribe aquí los compromisos para la próxima sesión.
          </div>

          <textarea
            className="w-full h-48 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#003B5C] outline-none text-sm leading-relaxed print:hidden"
            placeholder="• Objetivo 1: ...&#10;• Estrategia a implementar: ...&#10;• Fecha de seguimiento: ..."
            value={workPlan}
            onChange={(e) => setWorkPlan(e.target.value)}
          ></textarea>

          {/* Read-only view for print */}
          <div className="hidden print:block w-full min-h-[150px] p-4 border border-slate-200 rounded text-sm whitespace-pre-wrap">
            {workPlan || "Sin acuerdos registrados."}
          </div>
        </div>
      </div>

      <footer className="max-w-6xl mx-auto mt-12 text-center text-slate-400 text-xs pb-6 print:hidden">
        Herramienta de Apoyo Psicoeducativo • Universidad de La Sabana
      </footer>
    </div>
  );
}