export const quizResults = {
  chaos: { emoji: '🔥', title: 'Баранчик-разрушитель', img: '/images/quiz/chaos.jpg' },
  lazy: { emoji: '😴', title: 'Фландр-соня', img: '/images/quiz/lazy.jpg' },
  energy: { emoji: '⚡', title: 'Голландский спринтер', img: '/images/quiz/energy.jpg' },
  fluff: { emoji: '✨', title: 'Ангорский красавчик', img: '/images/quiz/fluff.jpg' },
  smart: { emoji: '🧠', title: 'Рекс-интеллектуал', img: '/images/quiz/smart.jpg' },
  foodie: { emoji: '🥕', title: 'Новозеландский гурман', img: '/images/quiz/foodie.jpg' },
  night: { emoji: '🌙', title: 'Львиноголовый полуночник', img: '/images/quiz/night.jpg' },
  shy: { emoji: '🫣', title: 'Гермелин-скромник', img: '/images/quiz/shy.jpg' },
}

// Один ответ может давать очки двум ключам — так результаты получаются живее.
export const quizQuestions = [
  {
    question: 'Идеальные выходные — это…',
    answers: [
      { text: 'спать, просыпаться только ради сена', keys: ['lazy'] },
      { text: 'устроить гонки по коридору', keys: ['energy'] },
      { text: 'проверить прочность всех проводов', keys: ['chaos'] },
      { text: 'вылизываться и красоваться', keys: ['fluff'] },
    ],
  },
  {
    question: 'Твоя любимая еда?',
    answers: [
      { text: 'морковь, разумеется', keys: ['foodie'] },
      { text: 'что угодно, главное бесплатно', keys: ['chaos', 'foodie'] },
      { text: 'сено и тишина', keys: ['lazy'] },
      { text: 'салат с красивой подачей', keys: ['fluff', 'foodie'] },
    ],
  },
  {
    question: 'Как ты встречаешь гостей?',
    answers: [
      { text: 'прыгаю на них от радости', keys: ['energy'] },
      { text: 'сначала наблюдаю из укрытия', keys: ['shy'] },
      { text: 'подойду, если принесли вкусняшку', keys: ['foodie'] },
      { text: 'красуюсь, пока меня не заметили', keys: ['fluff', 'shy'] },
    ],
  },
  {
    question: 'Ночью ты…',
    answers: [
      { text: 'спишь как убитый', keys: ['lazy'] },
      { text: 'устраиваешь гонки под кроватью', keys: ['energy', 'chaos'] },
      { text: 'разглядываешь луну из клетки', keys: ['night'] },
      { text: 'тихо грызёшь что-то запретное', keys: ['shy', 'chaos'] },
    ],
  },
  {
    question: 'Твой идеальный домик?',
    answers: [
      { text: 'тихий угол с мягкой подстилкой', keys: ['lazy'] },
      { text: 'многоэтажный лабиринт', keys: ['smart', 'energy'] },
      { text: 'место с видом на кухню', keys: ['foodie'] },
      { text: 'подстилка, достойная фотосессии', keys: ['fluff'] },
    ],
  },
  {
    question: 'Появилась в комнате новая вещь — ты…',
    answers: [
      { text: 'обязательно её погрызёшь', keys: ['chaos'] },
      { text: 'обнюхаешь и решишь, что это', keys: ['smart'] },
      { text: 'обойдёшь её на почтительном расстоянии', keys: ['shy'] },
      { text: 'прыгнешь на неё с места', keys: ['energy'] },
    ],
  },
  {
    question: 'Твой главный талант?',
    answers: [
      { text: 'засыпать в любой позе', keys: ['lazy'] },
      { text: 'находить еду в любом месте', keys: ['foodie', 'smart'] },
      { text: 'заводить всех на прогулке', keys: ['energy'] },
      { text: 'превращать квартиру в стройку', keys: ['chaos'] },
    ],
  },
  {
    question: 'Когда становится страшно, ты…',
    answers: [
      { text: 'прячешься под диван', keys: ['shy'] },
      { text: 'делаешь храбрый вид и идёшь разведать', keys: ['smart'] },
      { text: 'ждёшь ночи и выходишь тихонько', keys: ['night'] },
      { text: 'грызёшь проблему, как картон', keys: ['chaos'] },
    ],
  },
]
