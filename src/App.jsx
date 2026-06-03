import { useState } from 'react';

export default function IFALSkillMap() {
  const [name, setName] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState([]);

  const questions = skills.map((skill) => ({
    question: `Qual seu nível em ${skill}?`,
    options: ['Iniciante', 'Intermediário', 'Avançado'],
  }));

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  const nextQuestion = (option) => {
    const points =
      option === 'Avançado'
        ? 30
        : option === 'Intermediário'
        ? 20
        : 10;

    const newScore = score + points;

    setScore(newScore);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setFinished(true);
    }
  };

  const getLevel = () => {
    if (score >= 80) return 'Perfil Avançado 🚀';
    if (score >= 50) return 'Perfil Intermediário ⭐';

    return 'Perfil em Desenvolvimento 📚';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold mb-3">
          IFAL SkillMap 🧩
        </h1>

        <p className="text-slate-300 mb-10">
          Plataforma inteligente de mapeamento de competências.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="bg-slate-900 rounded-3xl p-6 border border-slate-700">

            <div className="flex items-center gap-4 mb-6">
              <img
                src="https://i.pravatar.cc/150?img=12"
                alt="perfil"
                className="w-20 h-20 rounded-full border-4 border-cyan-400"
              />

              <div className="w-full">
                <input
                  type="text"
                  placeholder="Digite seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 outline-none text-white w-full"
                />

                <p className="text-slate-400 mt-2">
                  Perfil de Competências
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-cyan-400 font-semibold mb-3">
                Suas Habilidades
              </h3>

              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="Ex: React"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 outline-none w-full"
                />

                <button
                  onClick={() => {
                    if (skillInput.trim() !== '') {
                      setSkills([...skills, skillInput]);
                      setSkillInput('');
                    }
                  }}
                  className="bg-cyan-500 hover:bg-cyan-400 px-4 rounded-xl font-semibold"
                >
                  Adicionar
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                if (!name) {
                  alert('Digite seu nome!');
                  return;
                }

                if (skills.length === 0) {
                  alert('Adicione pelo menos uma habilidade!');
                  return;
                }

                setStarted(true);
                setFinished(false);
                setCurrentQuestion(0);
                setScore(0);
              }}
              className="w-full bg-cyan-500 hover:bg-cyan-400 transition px-5 py-3 rounded-2xl font-semibold"
            >
              Fazer Teste de Habilidades 📝
            </button>

          </div>

          <div className="bg-slate-900 rounded-3xl p-6 border border-slate-700 lg:col-span-2">

            <h2 className="text-3xl font-bold mb-6">
              Mapa de Competências 📊
            </h2>

            <div className="space-y-6">

              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span>{skill}</span>
                    <span>Em análise</span>
                  </div>

                  <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                    <div className="bg-cyan-400 h-full w-[60%]" />
                  </div>
                </div>
              ))}

            </div>

          </div>

        </div>

        {started && (
          <div className="bg-slate-900 rounded-3xl p-6 border border-slate-700 mt-8">

            <h2 className="text-3xl font-bold mb-6">
              Teste Inteligente 📝
            </h2>

            {!finished ? (
              <div>

                <h3 className="text-2xl mb-6">
                  {questions[currentQuestion].question}
                </h3>

                <div className="flex flex-col gap-4">

                  {questions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => nextQuestion(option)}
                      className="bg-slate-800 hover:bg-cyan-500 transition p-4 rounded-2xl text-left"
                    >
                      {option}
                    </button>
                  ))}

                </div>

              </div>
            ) : (
              <div className="space-y-6 text-center">

                <h3 className="text-4xl font-bold text-green-400">
                  Resultado Final 🎉
                </h3>

                <p className="text-2xl">
                  Pontuação: {score}
                </p>

                <div className="bg-slate-800 p-6 rounded-3xl max-w-xl mx-auto">
                  <h4 className="text-3xl font-bold mb-4">
                    {getLevel()}
                  </h4>

                  <p className="text-slate-300">
                    {name}, seu perfil foi analisado com sucesso.
                  </p>
                </div>

                <div className="bg-slate-800 p-6 rounded-3xl max-w-xl mx-auto">
                  <h4 className="text-2xl font-bold mb-4">
                    Recomendações 🤖
                  </h4>

                  <ul className="space-y-2 text-slate-300">
                    <li>✅ Aprender tecnologias avançadas</li>
                    <li>✅ Criar projetos reais</li>
                    <li>✅ Melhorar portfólio</li>
                    <li>✅ Participar de hackathons</li>
                  </ul>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}