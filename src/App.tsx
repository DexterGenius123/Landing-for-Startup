import { Bot, Zap, Target, TrendingDown, CheckCircle, ArrowRight, Brain, Code, Clock } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <header className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-700 z-50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bot className="w-8 h-8 text-cyan-400" />
            <span className="text-xl font-bold">TestAI Pro</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Возможности</a>
            <a href="#how-it-works" className="hover:text-cyan-400 transition-colors">Как работает</a>
            <a href="#pricing" className="hover:text-cyan-400 transition-colors">Тарифы</a>
          </div>
          <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-2 rounded-lg font-semibold transition-colors">
            Начать
          </button>
        </nav>
      </header>

      <main className="pt-24">
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Тестирование ПО нового поколения с ИИ
              </h1>
              <p className="text-xl text-slate-300 mb-8">
                Снижение затрат на тестирование до 80%. Автоматическая генерация тест-кейсов и самообучающаяся система для непрерывной оптимизации.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Ссылка-замена для кнопки "Запросить демо" */}
                <a
                  href="https://ai-code-analyzer-git-main-dimashs-projects-3c6e2575.vercel.app?_vercel_share=uZgfcYs9ySu0CvB8uVC7qfLs6jyD0mlK"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-colors"
                >
                  Перейти на MVP <ArrowRight className="w-5 h-5" />
                </a>

                <button className="border-2 border-slate-600 hover:border-cyan-400 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                  Узнать больше
                </button>
              </div>
              <div className="mt-8 flex items-center gap-8 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Без кредитной карты</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>14 дней бесплатно</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl p-8 backdrop-blur-sm border border-slate-700">
                <div className="space-y-4">
                  <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700">
                    <div className="flex items-center gap-3 mb-2">
                      <Code className="w-5 h-5 text-cyan-400" />
                      <span className="text-sm font-mono text-slate-300">test_login.py</span>
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      <div>def test_user_login():</div>
                      <div className="ml-4">assert response.status == 200</div>
                    </div>
                  </div>
                  <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700">
                    <div className="flex items-center gap-3 mb-2">
                      <Brain className="w-5 h-5 text-purple-400" />
                      <span className="text-sm font-semibold">AI Анализ</span>
                    </div>
                    <div className="text-xs text-slate-400">
                      Сгенерировано 47 тест-кейсов<br/>
                      Покрытие кода: 94%
                    </div>
                  </div>
                  <div className="bg-green-900/30 rounded-lg p-4 border border-green-700">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-sm font-semibold">Все тесты пройдены</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-800/50 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">80%</div>
                <div className="text-slate-400">Снижение затрат</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">95%</div>
                <div className="text-slate-400">Покрытие кода</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">10x</div>
                <div className="text-slate-400">Быстрее</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">24/7</div>
                <div className="text-slate-400">Мониторинг</div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Ключевые возможности</h2>
            <p className="text-xl text-slate-400">Полный цикл автоматизации тестирования</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Автогенерация тестов</h3>
              <p className="text-slate-400 leading-relaxed">
                ИИ анализирует ваш код и автоматически создает полный набор тест-кейсов, охватывая edge cases и граничные условия.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Brain className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Самообучение</h3>
              <p className="text-slate-400 leading-relaxed">
                Модель дообучается на специфике вашего проекта, постоянно улучшая качество и релевантность генерируемых тестов.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <TrendingDown className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Снижение затрат на 80%</h3>
              <p className="text-slate-400 leading-relaxed">
                Радикальное сокращение времени и бюджета на QA при повышении качества покрытия тестами.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Точное обнаружение багов</h3>
              <p className="text-slate-400 leading-relaxed">
                Продвинутые алгоритмы выявляют критические ошибки до релиза, минимизируя риски для продакшена.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Clock className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Непрерывное тестирование</h3>
              <p className="text-slate-400 leading-relaxed">
                Интеграция в CI/CD пайплайн для автоматического запуска тестов при каждом коммите.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Code className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Поддержка всех языков</h3>
              <p className="text-slate-400 leading-relaxed">
                Python, JavaScript, Java, C++, Go и другие. Универсальная платформа для любого стека технологий.
              </p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-slate-800/50 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Как это работает</h2>
              <p className="text-xl text-slate-400">Три простых шага к автоматизированному тестированию</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="relative">
                <div className="bg-slate-900 rounded-xl p-8 border border-slate-700">
                  <div className="bg-cyan-500 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold mb-6">
                    1
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Подключение репозитория</h3>
                  <p className="text-slate-400">
                    Подключите GitHub, GitLab или Bitbucket за 60 секунд. ИИ проанализирует структуру проекта.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="bg-slate-900 rounded-xl p-8 border border-slate-700">
                  <div className="bg-cyan-500 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold mb-6">
                    2
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Генерация тестов</h3>
                  <p className="text-slate-400">
                    ИИ создает комплексные тест-кейсы и дообучается на специфике вашего кода.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="bg-slate-900 rounded-xl p-8 border border-slate-700">
                  <div className="bg-cyan-500 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold mb-6">
                    3
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Автоматический запуск</h3>
                  <p className="text-slate-400">
                    Тесты запускаются автоматически при каждом изменении. Получайте отчеты в реальном времени.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Прозрачные тарифы</h2>
            <p className="text-xl text-slate-400">Выберите план под ваши задачи</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700">
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <div className="text-4xl font-bold mb-6">$99<span className="text-xl text-slate-400">/мес</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">До 10,000 тестов/месяц</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">3 проекта</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Email поддержка</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Базовая аналитика</span>
                </li>
              </ul>
              <button className="w-full border-2 border-slate-600 hover:border-cyan-400 px-6 py-3 rounded-lg font-semibold transition-colors">
                Начать
              </button>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl p-8 border-2 border-cyan-500 relative">
              <div className="absolute top-0 right-8 bg-cyan-500 text-white px-4 py-1 rounded-b-lg text-sm font-semibold">
                Популярный
              </div>
              <h3 className="text-2xl font-bold mb-2">Professional</h3>
              <div className="text-4xl font-bold mb-6">$299<span className="text-xl text-slate-400">/мес</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">До 100,000 тестов/месяц</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Безлимитные проекты</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Приоритетная поддержка</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Продвинутая аналитика</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Дообучение модели</span>
                </li>
              </ul>
              <button className="w-full bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition-colors">
                Начать
              </button>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700">
              <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
              <div className="text-4xl font-bold mb-6">Custom</div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Безлимитные тесты</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Выделенная инфраструктура</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">24/7 поддержка</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Кастомная модель ИИ</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">On-premise развертывание</span>
                </li>
              </ul>
              <button className="w-full border-2 border-slate-600 hover:border-cyan-400 px-6 py-3 rounded-lg font-semibold transition-colors">
                Связаться
              </button>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6">Готовы революционизировать тестирование?</h2>
            <p className="text-xl text-slate-300 mb-8">
              Присоединяйтесь к сотням компаний, которые уже экономят миллионы на QA
            </p>
            <button className="bg-cyan-500 hover:bg-cyan-600 px-10 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center gap-2">
              Начать бесплатно <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Bot className="w-6 h-6 text-cyan-400" />
                <span className="text-lg font-bold">TestAI Pro</span>
              </div>
              <p className="text-slate-400 text-sm">
                Интеллектуальная платформа для автоматизации тестирования ПО
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Продукт</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Возможности</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Тарифы</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Интеграции</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Компания</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">О нас</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Блог</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Карьера</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Контакты</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Поддержка</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Документация</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Справка</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Статус</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Безопасность</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400 text-sm">
            © 2025 TestAI Pro. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
