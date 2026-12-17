import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Section from './components/layout/Section.jsx'
import BreedCatalog from './components/Breeds/BreedCatalog.jsx'
import CareGuide from './components/Care/CareGuide.jsx'
import FeedingCalculator from './components/Calculator/FeedingCalculator.jsx'
import Gallery from './components/Gallery/Gallery.jsx'
import CarrotGame from './components/Game/CarrotGame.jsx'
import Hero from './components/Hero/Hero.jsx'
import Quiz from './components/Quiz/Quiz.jsx'

const SECTION_IDS = ['top', 'breeds', 'calc', 'care', 'quiz', 'gallery', 'game']

export default function App() {
  return (
    <>
      <div className="page-backdrop" aria-hidden="true">
        <span className="backdrop-blob backdrop-blob--one" />
        <span className="backdrop-blob backdrop-blob--two" />
        <span className="backdrop-blob backdrop-blob--three" />
      </div>

      <Navbar sectionIds={SECTION_IDS} />

      <main>
        <Hero />

        <Section id="breeds" theme="breeds" title="Каталог пород" subtitle="24 породы: от карманных до таких, которые занимают всю клетку.">
          <BreedCatalog />
        </Section>

        <Section id="calc" theme="calc" title="Калькулятор кормления" subtitle="Прикинь, сколько сена, гранул и овощей понадобится твоему кролику.">
          <FeedingCalculator />
        </Section>

        <Section id="care" theme="care" title="Гайд по уходу" subtitle="Коротко и по делу: что важно каждый день, а что лучше обсудить с ветеринаром.">
          <CareGuide />
        </Section>

        <Section id="quiz" theme="quiz" title="Какой ты кролик?" subtitle="Восемь вопросов — и ты узнаешь свою кроличью сущность.">
          <Quiz />
        </Section>

        <Section id="gallery" theme="gallery" title="Галерея кроликов" subtitle="Здесь живут кролики, которых добавили вы.">
          <Gallery />
        </Section>

        <Section id="game" theme="game" title="Лови морковки" subtitle="Тридцать секунд, бегущие морковки и очень голодный кролик.">
          <CarrotGame />
        </Section>
      </main>

      <Footer />
    </>
  )
}
