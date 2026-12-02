const STORAGE_KEY = "coachfit.mvp.v5";
const ACTUAL_WEIGHT_REPAIR_VERSION = 1;

const seed = {
  meta: {
    actualWeightRepairVersion: ACTUAL_WEIGHT_REPAIR_VERSION
  },
  users: [
    {
      id: "user-1",
      name: "Сергей",
      age: 32,
      height: 190,
      weight: 73,
      goal: "набор массы",
      level: "средний",
      limitations: "Главная цель — набрать качественную мышечную массу до 80–82 кг без лишнего жира.",
      frequency: 4,
      waist: 78,
      appetite: "средний",
      sleepQuality: 7
    }
  ],
  genetic_profiles: [
    {
      id: "genetic-1",
      userId: "user-1",
      name: "Garden Fitness Genetic Profile",
      recovery: "среднее восстановление",
      strengthResponse: "умеренно высокая силовая адаптация",
      hypertrophyRange: "8-15 повторений",
      tendonRisk: "повышенное внимание к связкам и сухожилиям",
      caffeine: "кофеин перед тренировкой допустим при нормальном давлении и сне",
      cardio: "Zone 2 2-3 раза в неделю по 25-35 минут",
      appetiteControl: "контроль аппетита и талии 1 раз в неделю",
      coachRules: [
        "Держать основные рабочие подходы в диапазоне 8-15 повторений.",
        "Повышать нагрузку плавно: 2.5-5% после уверенного выполнения плана.",
        "Не повышать вес при RPE 9-10, боли в суставах или падении техники.",
        "Добавлять Zone 2 отдельно от тяжелых ног или после легких дней.",
        "Контролировать талию: быстрый рост талии означает избыток калорий.",
        "Кофеин использовать до тренировки, но не поздно вечером.",
        "Для связок и сухожилий держать разминочные подходы и избегать резких скачков веса."
      ]
    }
  ],
  exercises: [
    {
      id: "ex-bench",
      name: "Жим штанги лёжа",
      muscle: "грудь",
      type: "базовое",
      equipment: "штанга, скамья",
      technique: "Лопатки сведены, стопы устойчиво на полу, штанга опускается к нижней части груди.",
      mistakes: "Отрыв таза, отбив от груди, потеря контроля внизу.",
      alternatives: ["Жим гантелей лёжа", "Жим в тренажёре"]
    },
    {
      id: "ex-incline-db-press",
      name: "Жим гантелей на наклонной",
      muscle: "грудь",
      type: "базовое",
      equipment: "гантели, наклонная скамья",
      technique: "Опускай гантели под контролем, локти чуть ниже линии плеч, вверху не стукай гантели.",
      mistakes: "Слишком большой прогиб, потеря контроля внизу, разведение локтей строго в стороны.",
      alternatives: ["Жим штанги на наклонной", "Жим в тренажёре"]
    },
    {
      id: "ex-pec-deck",
      name: "Сведение рук в тренажёре",
      muscle: "грудь",
      type: "изолирующее",
      equipment: "тренажёр",
      technique: "Своди руки дугой, держи грудь раскрытой, возвращай рукояти медленно.",
      mistakes: "Рывок плечами, слишком глубокое растяжение, короткая амплитуда.",
      alternatives: ["Кроссовер", "Разводка гантелей"]
    },
    {
      id: "ex-triceps-pushdown",
      name: "Разгибание рук на блоке",
      muscle: "трицепс",
      type: "изолирующее",
      equipment: "верхний блок, канат или рукоять",
      technique: "Локти прижаты, разгибай до полного сокращения трицепса, корпус стабилен.",
      mistakes: "Раскачка корпусом, уход локтей вперёд, неполное разгибание.",
      alternatives: ["Французский жим", "Отжимания узким хватом"]
    },
    {
      id: "ex-overhead-extension",
      name: "Разгибание из-за головы",
      muscle: "трицепс",
      type: "изолирующее",
      equipment: "гантель или блок",
      technique: "Локти направлены вверх, движение контролируемое, плечи не поднимаются.",
      mistakes: "Разведение локтей, прогиб поясницы, слишком резкое опускание.",
      alternatives: ["Разгибание на блоке", "Французский жим"]
    },
    {
      id: "ex-french-press",
      name: "Французский жим",
      muscle: "трицепс",
      type: "изолирующее",
      equipment: "EZ-штанга или гантели",
      technique: "Плечи фиксированы, опускай вес ко лбу или за голову, разгибай без рывка.",
      mistakes: "Уход локтей в стороны, слишком большой вес, боль в локтях.",
      alternatives: ["Разгибание на блоке", "Жим узким хватом"]
    },
    {
      id: "ex-lat-pulldown",
      name: "Тяга верхнего блока",
      muscle: "спина",
      type: "базовое",
      equipment: "верхний блок",
      technique: "Тяни локти вниз к корпусу, грудь раскрыта, лопатки опускаются перед сгибанием рук.",
      mistakes: "Тяга руками без спины, завал назад, рывки.",
      alternatives: ["Подтягивания", "Тяга в хаммере"]
    },
    {
      id: "ex-row",
      name: "Горизонтальная тяга",
      muscle: "спина",
      type: "базовое",
      equipment: "блочный тренажёр",
      technique: "Корпус стабилен, тяни локтями назад, в конце своди лопатки.",
      mistakes: "Рывки корпусом, поднятые плечи, неполная амплитуда.",
      alternatives: ["Тяга гантели в наклоне", "Тяга штанги к поясу"]
    },
    {
      id: "ex-one-arm-db-row",
      name: "Тяга гантели одной рукой",
      muscle: "спина",
      type: "базовое",
      equipment: "гантель, скамья",
      technique: "Спина ровная, тяни локоть к тазу, не разворачивай корпус чрезмерно.",
      mistakes: "Рывок плечом, округление спины, короткая амплитуда.",
      alternatives: ["Горизонтальная тяга", "Тяга в тренажёре"]
    },
    {
      id: "ex-barbell-curl",
      name: "Подъем штанги на бицепс",
      muscle: "бицепс",
      type: "изолирующее",
      equipment: "штанга",
      technique: "Локти близко к корпусу, подъем без раскачки, опускание медленное.",
      mistakes: "Читинг корпусом, уход локтей вперед, неполное разгибание.",
      alternatives: ["Подъем EZ-штанги", "Сгибание на блоке"]
    },
    {
      id: "ex-hammer-curl",
      name: "Молотки",
      muscle: "бицепс/предплечья",
      type: "изолирующее",
      equipment: "гантели",
      technique: "Нейтральный хват, локти фиксированы, подъем без раскачки.",
      mistakes: "Раскачка, слишком быстрый негатив, подъем плеч.",
      alternatives: ["Канат на нижнем блоке", "Сгибание EZ-штанги"]
    },
    {
      id: "ex-scott-curl",
      name: "Скамья Скотта",
      muscle: "бицепс",
      type: "изолирующее",
      equipment: "скамья Скотта, EZ-штанга или тренажёр",
      technique: "Плечо лежит на подушке, не бросай вес вниз, сохраняй контроль внизу.",
      mistakes: "Отрыв плеча от подушки, переразгибание локтя, рывок снизу.",
      alternatives: ["Сгибание на блоке", "Подъем гантелей сидя"]
    },
    {
      id: "ex-hack-squat",
      name: "Гакк-присед",
      muscle: "ноги",
      type: "базовое",
      equipment: "гакк-тренажёр",
      technique: "Стопы устойчиво на платформе, колени по линии носков, глубина без потери таза.",
      mistakes: "Отрыв пяток, завал коленей внутрь, слишком короткая амплитуда.",
      alternatives: ["Жим ногами", "Присед со штангой"]
    },
    {
      id: "ex-leg-press",
      name: "Жим ногами",
      muscle: "ноги",
      type: "базовое",
      equipment: "тренажёр жима ногами",
      technique: "Опускай платформу под контролем, поясница прижата, не блокируй колени резко.",
      mistakes: "Отрыв таза, слишком глубокое опускание без контроля, сведение коленей.",
      alternatives: ["Гакк-присед", "Выпады"]
    },
    {
      id: "ex-leg-extension",
      name: "Разгибание ног",
      muscle: "квадрицепс",
      type: "изолирующее",
      equipment: "тренажёр",
      technique: "Поднимай вес до сокращения квадрицепса, вверху короткая пауза, вниз плавно.",
      mistakes: "Рывок снизу, слишком большой вес, бросание платформы.",
      alternatives: ["Сисси-присед", "Болгарские выпады"]
    },
    {
      id: "ex-lying-leg-curl",
      name: "Сгибание ног лёжа",
      muscle: "бицепс бедра",
      type: "изолирующее",
      equipment: "тренажёр",
      technique: "Таз прижат, сгибай ноги без рывка, вверху короткая пауза.",
      mistakes: "Отрыв таза, рывки, неполное опускание.",
      alternatives: ["Сгибание ног сидя", "Румынская тяга"]
    },
    {
      id: "ex-seated-leg-curl",
      name: "Сгибание ног сидя",
      muscle: "бицепс бедра",
      type: "изолирующее",
      equipment: "тренажёр",
      technique: "Корпус прижат, движение плавное, сохраняй натяжение в задней поверхности бедра.",
      mistakes: "Слишком быстрый темп, отрыв таза, короткая амплитуда.",
      alternatives: ["Сгибание ног лёжа", "Гиперэкстензия"]
    },
    {
      id: "ex-calf-raise",
      name: "Икры стоя/сидя",
      muscle: "икры",
      type: "изолирующее",
      equipment: "тренажёр или платформа",
      technique: "Полная амплитуда, пауза вверху, контролируемое растяжение внизу.",
      mistakes: "Пружинящий темп, неполная амплитуда, завал стопы.",
      alternatives: ["Икры в жиме ногами", "Подъемы на одной ноге"]
    },
    {
      id: "ex-press",
      name: "Жим гантелей сидя",
      muscle: "плечи",
      type: "базовое",
      equipment: "гантели, скамья",
      technique: "Локти немного перед корпусом, движение вверх без переразгибания поясницы.",
      mistakes: "Прогиб в пояснице, стук гантелей, слишком низкое опускание без контроля.",
      alternatives: ["Жим в тренажёре", "Армейский жим"]
    },
    {
      id: "ex-lateral-raise",
      name: "Подъемы в стороны",
      muscle: "средняя дельта",
      type: "изолирующее",
      equipment: "гантели",
      technique: "Поднимай локти в стороны до уровня плеч, кисти нейтральны, корпус неподвижен.",
      mistakes: "Махи корпусом, подъем трапецией, слишком большой вес.",
      alternatives: ["Подъемы в стороны в кроссовере", "Тренажёр на дельты"]
    },
    {
      id: "ex-rear-delt-fly",
      name: "Обратная разводка",
      muscle: "задняя дельта",
      type: "изолирующее",
      equipment: "тренажёр или гантели",
      technique: "Разводи руки через локти, лопатки не зажимай чрезмерно, темп плавный.",
      mistakes: "Рывки, работа трапецией, слишком короткая амплитуда.",
      alternatives: ["Face pull", "Разводка в наклоне"]
    },
    {
      id: "ex-front-raise",
      name: "Подъем перед собой",
      muscle: "передняя дельта",
      type: "изолирующее",
      equipment: "гантели или диск",
      technique: "Поднимай вес до уровня плеч, корпус стабилен, вниз под контролем.",
      mistakes: "Раскачка, подъем выше нужного, прогиб поясницы.",
      alternatives: ["Жим гантелей", "Подъем в кроссовере"]
    },
    {
      id: "ex-shrug",
      name: "Шраги",
      muscle: "трапеции",
      type: "изолирующее",
      equipment: "гантели или штанга",
      technique: "Поднимай плечи вверх, без вращения, короткая пауза в верхней точке.",
      mistakes: "Круговые движения плечами, рывки, сгибание рук.",
      alternatives: ["Шраги в тренажёре", "Фермерская прогулка"]
    },
    {
      id: "ex-rdl",
      name: "Румынская тяга",
      muscle: "задняя цепь",
      type: "базовое",
      equipment: "штанга или гантели",
      technique: "Мягкие колени, таз уходит назад, спина нейтральна, вес идет близко к ногам.",
      mistakes: "Округление спины, слишком глубокий наклон без контроля, рывок с пола.",
      alternatives: ["Гиперэкстензия", "Сгибание ног лёжа"]
    },
    {
      id: "ex-bulgarian-split-squat",
      name: "Болгарский сплит-присед",
      muscle: "ноги/ягодицы",
      type: "базовое",
      equipment: "гантели, скамья",
      technique: "Передняя стопа устойчива, корпус слегка наклонен, колено идет по линии стопы.",
      mistakes: "Падение таза, завал колена внутрь, слишком короткая амплитуда.",
      alternatives: ["Жим ногами", "Выпады"]
    },
    {
      id: "ex-back-extension",
      name: "Гиперэкстензия",
      muscle: "ягодицы/разгибатели спины",
      type: "базовое",
      equipment: "римский стул",
      technique: "Поднимай корпус за счет ягодиц и задней поверхности бедра, не переразгибай поясницу.",
      mistakes: "Резкое переразгибание, работа только поясницей, отсутствие контроля вниз.",
      alternatives: ["Румынская тяга", "Ягодичный мост"]
    },
    {
      id: "ex-face-pull",
      name: "Face pull",
      muscle: "задняя дельта/ротаторы плеча",
      type: "мобилити",
      equipment: "канат на блоке",
      technique: "Тяни канат к лицу, локти высоко, лопатки двигаются свободно, темп спокойный.",
      mistakes: "Слишком большой вес, прогиб поясницы, тяга только руками.",
      alternatives: ["Обратная разводка", "Разводка в наклоне"]
    },
    {
      id: "ex-ez-curl",
      name: "Подъем EZ-штанги",
      muscle: "бицепс",
      type: "изолирующее",
      equipment: "EZ-штанга",
      technique: "Запястья нейтральны, локти рядом с корпусом, негатив медленный.",
      mistakes: "Читинг корпусом, бросание веса, уход локтей вперед.",
      alternatives: ["Подъем штанги на бицепс", "Скамья Скотта"]
    },
    {
      id: "ex-dips-close",
      name: "Отжимания на брусьях/узким хватом",
      muscle: "трицепс/грудь",
      type: "базовое",
      equipment: "брусья или собственный вес",
      technique: "Корпус стабилен, локти не разлетаются, работай в контролируемой амплитуде.",
      mistakes: "Провал плеч, резкое опускание, боль в локтях или плечах.",
      alternatives: ["Жим узким хватом", "Разгибание на блоке"]
    }
  ],
  workout_programs: [
    {
      id: "program-1",
      userId: "user-1",
      name: "Генетический upper/lower — 4 дня",
      template: "Верх A / Низ A / Верх B / Низ B + Zone 2 2–3 раза в неделю",
      currentDayIndex: 0
    }
  ],
  workout_days: [
    {
      id: "day-1",
      programId: "program-1",
      order: 1,
      title: "Верх A",
      focus: "грудь/спина/дельты/руки",
      exercises: [
        planExercise("ex-bench", 3, "8-10", 0, 150, "Основное движение без частых 1ПМ: оставь 1–2 повтора в запасе, прогресс +2.5–5%."),
        planExercise("ex-row", 3, "8-12", 0, 120, "Тяни локтями, пауза в сведении лопаток, без рывков корпусом."),
        planExercise("ex-incline-db-press", 3, "10-12", 0, 120, "Гантели повышай плавно на 1–2 кг после чистого выполнения."),
        planExercise("ex-lat-pulldown", 3, "10-12", 0, 120, "Грудь раскрыта, плечи вниз, не превращай упражнение в сгибание рук."),
        planExercise("ex-lateral-raise", 2, "12-15", 0, 75, "Средняя дельта, легкий вес, без инерции."),
        planExercise("ex-triceps-pushdown", 2, "10-15", 0, 75, "Трицепс дозированно, без боли в локтях."),
        planExercise("ex-hammer-curl", 2, "10-15", 0, 75, "Руки как добивка, не отдельный приоритет дня.")
      ]
    },
    {
      id: "day-2",
      programId: "program-1",
      order: 2,
      title: "Низ A",
      focus: "квадрицепс/задняя цепь/икры",
      exercises: [
        planExercise("ex-hack-squat", 3, "8-12", 0, 150, "Главное движение ног: техника и колени по линии стоп важнее веса."),
        planExercise("ex-rdl", 3, "8-12", 0, 150, "Задняя цепь под контролем, без рывков и без отказа."),
        planExercise("ex-leg-press", 2, "10-15", 0, 120, "Добор объема квадрицепса, поясница прижата."),
        planExercise("ex-lying-leg-curl", 3, "10-15", 0, 90, "Бицепс бедра, плавная амплитуда и пауза вверху."),
        planExercise("ex-calf-raise", 3, "10-15", 0, 60, "Полная амплитуда, без пружины.")
      ]
    },
    {
      id: "day-3",
      programId: "program-1",
      order: 3,
      title: "Верх B",
      focus: "плечи/спина/грудь/руки",
      exercises: [
        planExercise("ex-press", 3, "8-10", 0, 150, "Плечевой жим без переразгибания поясницы, запас 1–2 повтора."),
        planExercise("ex-one-arm-db-row", 3, "10-12", 0, 120, "Контроль корпуса, тяни локоть к тазу."),
        planExercise("ex-pec-deck", 3, "10-15", 0, 75, "Грудь во второй раз за цикл, без тяжелой нагрузки на связки."),
        planExercise("ex-rear-delt-fly", 3, "12-15", 0, 75, "Задняя дельта и здоровье плеч, медленно и чисто."),
        planExercise("ex-face-pull", 2, "12-15", 0, 60, "Ротаторы плеча и лопатки, вес легкий."),
        planExercise("ex-ez-curl", 2, "10-15", 0, 75, "Бицепс как умеренная добивка."),
        planExercise("ex-overhead-extension", 2, "10-15", 0, 75, "Длинная головка трицепса, без боли в локтях.")
      ]
    },
    {
      id: "day-4",
      programId: "program-1",
      order: 4,
      title: "Низ B",
      focus: "ягодицы/задняя цепь/квадрицепс",
      exercises: [
        planExercise("ex-leg-press", 3, "10-12", 0, 150, "Второй стимул ног за цикл, не в отказ."),
        planExercise("ex-bulgarian-split-squat", 3, "8-12", 0, 120, "Односторонняя работа для ног и ягодиц, техника важнее веса."),
        planExercise("ex-seated-leg-curl", 3, "10-15", 0, 90, "Задняя поверхность бедра, плавно и без рывка."),
        planExercise("ex-leg-extension", 2, "12-15", 0, 75, "Добор квадрицепса, пауза вверху."),
        planExercise("ex-back-extension", 2, "10-15", 0, 90, "Легкая задняя цепь, не переразгибай поясницу."),
        planExercise("ex-calf-raise", 3, "10-15", 0, 60, "Икры второй раз за цикл, полная амплитуда.")
      ]
    }
  ],
  workout_sessions: [],
  workout_session_exercises: [],
  workout_sets: [],
  trainer_recommendations: []
};

function planExercise(exerciseId, sets, reps, weight, rest, coachNotes) {
  return {
    id: crypto.randomUUID(),
    exerciseId,
    sets,
    reps,
    weight,
    rest,
    coachNotes
  };
}

function targetReps(reps) {
  const value = String(reps).trim().toLowerCase();
  if (value.includes("макс")) return 15;
  const numbers = value.match(/\d+/g);
  if (!numbers) return 10;
  return Number(numbers[numbers.length - 1]);
}

function programTemplate(frequency) {
  const templates = {
    3: {
      name: "Генетический fullbody — 3 дня",
      template: "Верх / Низ / Фулбоди + Zone 2 2–3 раза в неделю",
      days: [
        {
          title: "Верх",
          focus: "грудь/спина/дельты/руки",
          exercises: [
            planExercise("ex-bench", 3, "8-10", 0, 150, "Основное движение без частых 1ПМ: оставь 1–2 повтора в запасе."),
            planExercise("ex-row", 3, "8-12", 0, 120, "Горизонтальная тяга для толщины спины, без рывков корпусом."),
            planExercise("ex-incline-db-press", 3, "10-12", 0, 120, "Верх груди, гантели повышай плавно на 1–2 кг."),
            planExercise("ex-lat-pulldown", 3, "10-12", 0, 120, "Тяни локтями вниз, плечи не поднимай."),
            planExercise("ex-lateral-raise", 2, "12-15", 0, 75, "Средняя дельта, чистая техника важнее веса."),
            planExercise("ex-triceps-pushdown", 2, "10-15", 0, 75, "Трицепс дозированно, без боли в локтях."),
            planExercise("ex-hammer-curl", 2, "10-15", 0, 75, "Бицепс как добивка, не до отказа.")
          ]
        },
        {
          title: "Низ",
          focus: "квадрицепс/задняя цепь/икры",
          exercises: [
            planExercise("ex-hack-squat", 3, "8-12", 0, 150, "Главное движение ног, колени по линии стоп."),
            planExercise("ex-rdl", 3, "8-12", 0, 150, "Задняя цепь под контролем, без резкого растяжения."),
            planExercise("ex-leg-press", 2, "10-15", 0, 120, "Добор объема ног, поясница прижата."),
            planExercise("ex-lying-leg-curl", 3, "10-15", 0, 90, "Бицепс бедра, плавная амплитуда."),
            planExercise("ex-calf-raise", 3, "10-15", 0, 60, "Икры, полная амплитуда и пауза вверху.")
          ]
        },
        {
          title: "Фулбоди",
          focus: "второй стимул всего тела",
          exercises: [
            planExercise("ex-press", 3, "8-10", 0, 150, "Плечевой жим без переразгибания поясницы."),
            planExercise("ex-one-arm-db-row", 3, "10-12", 0, 120, "Контроль корпуса, тяни локоть к тазу."),
            planExercise("ex-pec-deck", 2, "10-15", 0, 75, "Грудь без тяжелой нагрузки на связки."),
            planExercise("ex-bulgarian-split-squat", 2, "8-12", 0, 120, "Односторонняя работа для ног и ягодиц."),
            planExercise("ex-seated-leg-curl", 2, "10-15", 0, 90, "Задняя поверхность бедра, без рывков."),
            planExercise("ex-face-pull", 2, "12-15", 0, 60, "Ротаторы плеча и здоровье лопаток.")
          ]
        }
      ]
    },
    4: {
      name: "Генетический upper/lower — 4 дня",
      template: "Верх A / Низ A / Верх B / Низ B + Zone 2 2–3 раза в неделю",
      days: [
        {
          title: "Верх A",
          focus: "грудь/спина/дельты/руки",
          exercises: [
            planExercise("ex-bench", 3, "8-10", 0, 150, "Основное движение без частых 1ПМ: оставь 1–2 повтора в запасе, прогресс +2.5–5%."),
            planExercise("ex-row", 3, "8-12", 0, 120, "Тяни локтями, пауза в сведении лопаток, без рывков корпусом."),
            planExercise("ex-incline-db-press", 3, "10-12", 0, 120, "Гантели повышай плавно на 1–2 кг после чистого выполнения."),
            planExercise("ex-lat-pulldown", 3, "10-12", 0, 120, "Грудь раскрыта, плечи вниз, не превращай упражнение в сгибание рук."),
            planExercise("ex-lateral-raise", 2, "12-15", 0, 75, "Средняя дельта, легкий вес, без инерции."),
            planExercise("ex-triceps-pushdown", 2, "10-15", 0, 75, "Трицепс дозированно, без боли в локтях."),
            planExercise("ex-hammer-curl", 2, "10-15", 0, 75, "Руки как добивка, не отдельный приоритет дня.")
          ]
        },
        {
          title: "Низ A",
          focus: "квадрицепс/задняя цепь/икры",
          exercises: [
            planExercise("ex-hack-squat", 3, "8-12", 0, 150, "Главное движение ног: техника и колени по линии стоп важнее веса."),
            planExercise("ex-rdl", 3, "8-12", 0, 150, "Задняя цепь под контролем, без рывков и без отказа."),
            planExercise("ex-leg-press", 2, "10-15", 0, 120, "Добор объема квадрицепса, поясница прижата."),
            planExercise("ex-lying-leg-curl", 3, "10-15", 0, 90, "Бицепс бедра, плавная амплитуда и пауза вверху."),
            planExercise("ex-calf-raise", 3, "10-15", 0, 60, "Полная амплитуда, без пружины.")
          ]
        },
        {
          title: "Верх B",
          focus: "плечи/спина/грудь/руки",
          exercises: [
            planExercise("ex-press", 3, "8-10", 0, 150, "Плечевой жим без переразгибания поясницы, запас 1–2 повтора."),
            planExercise("ex-one-arm-db-row", 3, "10-12", 0, 120, "Контроль корпуса, тяни локоть к тазу."),
            planExercise("ex-pec-deck", 3, "10-15", 0, 75, "Грудь во второй раз за цикл, без тяжелой нагрузки на связки."),
            planExercise("ex-rear-delt-fly", 3, "12-15", 0, 75, "Задняя дельта и здоровье плеч, медленно и чисто."),
            planExercise("ex-face-pull", 2, "12-15", 0, 60, "Ротаторы плеча и лопатки, вес легкий."),
            planExercise("ex-ez-curl", 2, "10-15", 0, 75, "Бицепс как умеренная добивка."),
            planExercise("ex-overhead-extension", 2, "10-15", 0, 75, "Длинная головка трицепса, без боли в локтях.")
          ]
        },
        {
          title: "Низ B",
          focus: "ягодицы/задняя цепь/квадрицепс",
          exercises: [
            planExercise("ex-leg-press", 3, "10-12", 0, 150, "Второй стимул ног за цикл, не в отказ."),
            planExercise("ex-bulgarian-split-squat", 3, "8-12", 0, 120, "Односторонняя работа для ног и ягодиц, техника важнее веса."),
            planExercise("ex-seated-leg-curl", 3, "10-15", 0, 90, "Задняя поверхность бедра, плавно и без рывка."),
            planExercise("ex-leg-extension", 2, "12-15", 0, 75, "Добор квадрицепса, пауза вверху."),
            planExercise("ex-back-extension", 2, "10-15", 0, 90, "Легкая задняя цепь, не переразгибай поясницу."),
            planExercise("ex-calf-raise", 3, "10-15", 0, 60, "Икры второй раз за цикл, полная амплитуда.")
          ]
        }
      ]
    },
    5: {
      name: "Генетический split — 5 дней",
      template: "Грудь+трицепс / Спина+бицепс / Ноги / Плечи / Руки-памп",
      days: [
        {
          title: "Грудь + трицепс",
          focus: "грудь/трицепс",
          exercises: [
            planExercise("ex-bench", 3, "8-10", 0, 150, "Главный жим без отказа, держи 1–2 повтора в запасе."),
            planExercise("ex-incline-db-press", 3, "10-12", 0, 120, "Верх груди, прогресс гантелей на 1–2 кг."),
            planExercise("ex-pec-deck", 3, "12-15", 0, 75, "Добор груди без лишней нагрузки на плечи."),
            planExercise("ex-triceps-pushdown", 3, "10-12", 0, 75, "Локти прижаты, без рывков."),
            planExercise("ex-overhead-extension", 2, "10-12", 0, 75, "Длинная головка трицепса, без боли в локтях.")
          ]
        },
        {
          title: "Спина + бицепс",
          focus: "спина/бицепс",
          exercises: [
            planExercise("ex-lat-pulldown", 3, "10-12", 0, 120, "Широчайшие, тяни локтями вниз."),
            planExercise("ex-row", 3, "8-12", 0, 120, "Толщина спины, пауза в сведении лопаток."),
            planExercise("ex-one-arm-db-row", 3, "10-12", 0, 120, "Контроль корпуса, без разворота тазом."),
            planExercise("ex-ez-curl", 3, "10-12", 0, 75, "Бицепс без читинга."),
            planExercise("ex-hammer-curl", 2, "12-15", 0, 75, "Плечелучевая и предплечье, спокойный негатив.")
          ]
        },
        {
          title: "Ноги",
          focus: "квадрицепс/ягодицы/задняя цепь/икры",
          exercises: [
            planExercise("ex-hack-squat", 3, "8-12", 0, 150, "Главное движение ног, техника важнее веса."),
            planExercise("ex-rdl", 3, "8-12", 0, 150, "Задняя цепь под контролем, не тяни в отказ."),
            planExercise("ex-leg-press", 3, "10-15", 0, 120, "Объем ног, поясница прижата."),
            planExercise("ex-lying-leg-curl", 3, "10-15", 0, 90, "Бицепс бедра, плавная амплитуда."),
            planExercise("ex-calf-raise", 4, "12-15", 0, 60, "Икры, полная амплитуда.")
          ]
        },
        {
          title: "Плечи",
          focus: "дельты/трапеции/здоровье плеч",
          exercises: [
            planExercise("ex-press", 3, "8-10", 0, 150, "Основной жим плеч без переразгибания поясницы."),
            planExercise("ex-lateral-raise", 3, "12-15", 0, 75, "Средняя дельта, без махов корпусом."),
            planExercise("ex-rear-delt-fly", 3, "12-15", 0, 75, "Задняя дельта, медленно и чисто."),
            planExercise("ex-face-pull", 2, "12-15", 0, 60, "Ротаторы плеча и лопатки."),
            planExercise("ex-shrug", 2, "10-12", 0, 90, "Трапеции без вращения плечами.")
          ]
        },
        {
          title: "Руки-памп",
          focus: "бицепс/трицепс без лишнего отказа",
          exercises: [
            planExercise("ex-triceps-pushdown", 3, "12-15", 0, 75, "Памп трицепса, локти стабильны."),
            planExercise("ex-overhead-extension", 2, "12-15", 0, 75, "Длинная головка трицепса, без боли."),
            planExercise("ex-ez-curl", 3, "10-12", 0, 75, "Бицепс, строгий подъем."),
            planExercise("ex-hammer-curl", 3, "12-15", 0, 75, "Молотки, нейтральный хват."),
            planExercise("ex-scott-curl", 2, "12-15", 0, 75, "Контроль внизу, не бросай вес."),
            planExercise("ex-dips-close", 2, "макс", 0, 120, "Только без боли в плечах и локтях.")
          ]
        }
      ]
    }
  };
  return templates[Number(frequency)] || templates[4];
}

let state;
let activeTab = "home";
let activeSession = null;
let activeRestTimer = null;
let timerLoop = null;
let historyExportRange = { from: "", to: "" };

async function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const fallback = structuredClone(seed);
  const loaded = raw ? parseState(raw, fallback) : fallback;
  return applyBundledGeneticProfile(loaded);
}

function parseState(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function applyBundledGeneticProfile(appState) {
  try {
    const response = await fetch("./genetic_profile_garden_fitness.json", { cache: "no-store" });
    if (!response.ok) return normalizeState(appState);
    const profile = await response.json();
    return normalizeState({
      ...appState,
      genetic_profiles: [profile]
    });
  } catch {
    return normalizeState(appState);
  }
}

function normalizeState(appState) {
  appState.meta = appState.meta || {};
  const workoutDayCount = Array.isArray(appState.workout_days) ? appState.workout_days.length : 0;
  const profile = appState.users?.[0];
  if (profile && workoutDayCount > 0 && Number(profile.frequency) !== workoutDayCount) {
    profile.frequency = workoutDayCount;
  }
  if (Number(appState.meta.actualWeightRepairVersion || 0) < ACTUAL_WEIGHT_REPAIR_VERSION) {
    repairProgramWeightsFromHistory(appState);
    appState.meta.actualWeightRepairVersion = ACTUAL_WEIGHT_REPAIR_VERSION;
  }
  return appState;
}

function repairProgramWeightsFromHistory(appState) {
  const sessions = [...(appState.workout_sessions || [])].sort((a, b) => new Date(a.finishedAt) - new Date(b.finishedAt));
  sessions.forEach((session) => {
    const day = appState.workout_days?.find((item) => item.id === session.workoutDayId)
      || appState.workout_days?.find((item) => item.title === session.dayTitle);
    if (!day) return;
    const sessionExercises = (appState.workout_session_exercises || []).filter((item) => item.sessionId === session.id && !item.skipped && !item.temporaryReplacement);
    sessionExercises.forEach((sessionExercise) => {
      const plan = day.exercises.find((item) => item.exerciseId === sessionExercise.exerciseId);
      if (!plan) return;
      const sets = (appState.workout_sets || []).filter((set) => set.sessionExerciseId === sessionExercise.id);
      const doneSets = sets.filter((set) => set.done);
      if (!doneSets.length) return;
      const actualWorkingWeight = doneSets.reduce((sum, set) => sum + Number(set.actualWeight), 0) / doneSets.length;
      if (actualWorkingWeight <= 0) return;
      const plannedDone = sets.every((set) => set.done && Number(set.actualReps) >= Number(set.plannedReps));
      const rpe = Number(sessionExercise.rpe);
      if (plannedDone && rpe < 8) plan.weight = roundWeight(actualWorkingWeight * 1.035);
      if (plannedDone && rpe >= 8 && rpe <= 9) plan.weight = roundWeight(actualWorkingWeight);
      if (!plannedDone && rpe >= 9) plan.weight = roundWeight(actualWorkingWeight * 0.96);
      if (!plannedDone && rpe < 9) plan.weight = roundWeight(actualWorkingWeight);
    });
  });
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function user() {
  return state.users[0];
}

function geneticProfile() {
  return state.genetic_profiles?.[0];
}

function program() {
  return state.workout_programs[0];
}

function orderedDays() {
  return [...state.workout_days].sort((a, b) => a.order - b.order);
}

function programFrequency() {
  return orderedDays().length;
}

function frequencyOptions() {
  return [3, 4, 5];
}

function renderFrequencySelect(selected = programFrequency()) {
  return `
    <div class="field">
      <label>Тренировок в неделю</label>
      <select data-action="change-frequency" name="frequency">
        ${frequencyOptions().map((value) => `<option value="${value}" ${Number(selected) === value ? "selected" : ""}>${value} трен./нед.</option>`).join("")}
      </select>
    </div>
  `;
}

function todayDay() {
  return orderedDays()[program().currentDayIndex % orderedDays().length];
}

function dayById(dayId) {
  return orderedDays().find((day) => day.id === dayId);
}

function setCurrentDay(dayId) {
  const index = orderedDays().findIndex((day) => day.id === dayId);
  if (index < 0) return;
  program().currentDayIndex = index;
  saveState();
}

function exerciseById(id) {
  return state.exercises.find((exercise) => exercise.id === id);
}

function lastSession() {
  return [...state.workout_sessions].sort((a, b) => new Date(b.finishedAt) - new Date(a.finishedAt))[0];
}

function lastRecommendation() {
  return [...state.trainer_recommendations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
}

function sessionExercises(sessionId) {
  return state.workout_session_exercises.filter((item) => item.sessionId === sessionId);
}

function setsFor(sessionExerciseId) {
  return state.workout_sets.filter((set) => set.sessionExerciseId === sessionExerciseId);
}

function navItems() {
  return [
    ["home", "⌂", "Главная"],
    ["workout", "▶", "Тренировка"],
    ["program", "▦", "Программа"],
    ["history", "↗", "История"],
    ["genetics", "◇", "Генетика"],
    ["profile", "◉", "Профиль"],
    ["admin", "⚙", "Админка"]
  ];
}

function render() {
  document.getElementById("app").innerHTML = `
    <main class="shell">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">CF</div>
          <div>
            <h1>CoachFit</h1>
            <p>${user().goal} · ${programFrequency()} трен./нед.</p>
          </div>
        </div>
        <div class="desktop-tabs">${navItems().map(navButton).join("")}</div>
      </header>
      ${renderPage()}
    </main>
    <nav class="nav">${navItems().map(navButton).join("")}</nav>
  `;
  bindEvents();
  ensureTimerLoop();
}

function navButton([id, icon, label]) {
  return `<button class="${activeTab === id ? "active" : ""}" data-tab="${id}"><span>${icon}</span><br>${label}</button>`;
}

function renderPage() {
  const pages = {
    home: renderHome,
    workout: renderWorkout,
    program: renderProgram,
    history: renderHistory,
    genetics: renderGenetics,
    profile: renderProfile,
    admin: renderAdmin
  };
  return pages[activeTab]();
}

function renderHome() {
  const day = todayDay();
  const rec = lastRecommendation();
  const last = lastSession();
  const genetic = geneticProfile();
  const geneticSummary = genetic?.geneticCoachSummary || {};
  return `
    <section class="hero">
      <div class="today">
        <p>Сегодня</p>
        <h2>${day.title}</h2>
        <p>${day.exercises.length} упражнения · ${day.exercises.reduce((sum, item) => sum + Number(item.sets), 0)} подходов · фокус: ${day.focus}</p>
        <div class="tag-row">
          ${day.exercises.map((item) => `<span class="tag">${exerciseById(item.exerciseId).name} ${formatWeight(item.weight)}</span>`).join("")}
        </div>
        <div style="height:14px"></div>
        ${renderWorkoutDayPicker(day.id)}
        <div style="height:10px"></div>
        <button class="primary" data-action="start-workout">Начать тренировку</button>
      </div>
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>Рекомендация</h2>
            <p>${rec ? rec.coachComment : "Начни тренировку и зафиксируй фактические веса, повторения и RPE."}</p>
          </div>
        </div>
        ${rec ? renderRecommendation(rec) : `<div class="empty">После первой тренировки появится автоматический план на следующий раз.</div>`}
      </div>
    </section>
    <div style="height:12px"></div>
    <section class="grid two">
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>AI Coach</h2>
            <p>${genetic ? `Учитывается генетика: ${geneticSummary.bestRepRange}, ${geneticSummary.progression}, ${geneticSummary.cardio}.` : "Добавь профиль генетики, чтобы тренер точнее подбирал нагрузку."}</p>
          </div>
        </div>
        <div class="tag-row">
          <span class="tag good">+2.5-5%</span>
          <span class="tag">8-15 повторений</span>
          <span class="tag">Zone 2</span>
          <span class="tag warn">COL5A1: связки/сухожилия</span>
          <span class="tag">CYP1A2: кофеин</span>
        </div>
      </div>
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>Контроль массы</h2>
            <p>Талия ${user().waist || "—"} см · аппетит: ${user().appetite || "—"} · сон: ${user().sleepQuality || "—"}/10</p>
          </div>
        </div>
        <p class="muted-note">Если талия растёт быстрее веса, держи калории аккуратнее. Если аппетит проседает, не повышай объём тренировки слишком резко.</p>
      </div>
    </section>
    <div style="height:12px"></div>
    <section class="metric-row">
      ${metric("Тренировок", state.workout_sessions.length, "выполнено")}
      ${metric("Объём", `${Math.round(totalVolume())}`, "кг × повторы")}
      ${metric("Макс. вес", `${maxWorkingWeight()} кг`, "рабочий")}
      ${metric("Пропуски", skippedExercisesCount(), "упражнений")}
    </section>
    <div style="height:12px"></div>
    <section class="panel pad">
      <div class="section-title">
        <div>
          <h2>Последний результат</h2>
          <p>${last ? formatDate(last.finishedAt) : "История пока пустая"}</p>
        </div>
      </div>
      ${last ? renderSessionSummary(last) : `<div class="empty">Заверши тренировку, чтобы увидеть результат.</div>`}
    </section>
  `;
}

function renderWorkoutDayPicker(selectedDayId) {
  return `
    <div class="field">
      <label>Выбрать день</label>
      <select data-action="select-workout-day">
        ${orderedDays().map((day) => `<option value="${day.id}" ${day.id === selectedDayId ? "selected" : ""}>День ${day.order} — ${day.title}</option>`).join("")}
      </select>
    </div>
  `;
}

function renderGenetics() {
  const genetic = geneticProfile();
  const summary = genetic.geneticCoachSummary || {};
  const markers = genetic.markers || [];
  const rules = genetic.coachRules || {};
  const markerTags = markers.slice(0, 6).map((marker) => `<span class="tag">${marker.gene}: ${marker.result}</span>`).join("");
  return `
    <section class="grid two">
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>Генетический профиль</h2>
            <p>${genetic.person?.name || user().name} · ${genetic.source || "профиль из файла"} · версия ${genetic.profileVersion || "—"}</p>
          </div>
        </div>
        <div class="list">
          <div class="item"><h3>Тип тренировок</h3><p>${summary.trainingType}</p></div>
          <div class="item"><h3>Рабочие повторы</h3><p>${summary.bestRepRange}; дополнительно ${summary.secondaryRepRange}</p></div>
          <div class="item"><h3>Прогрессия</h3><p>${summary.progression}</p></div>
          <div class="item"><h3>Частота и кардио</h3><p>${summary.frequency}. ${summary.cardio}</p></div>
        </div>
        <div style="height:12px"></div>
        <div class="list">
          <div class="item"><h3>Восстановление</h3><p>${summary.recovery}</p></div>
          <div class="item"><h3>Питание</h3><p>${summary.nutrition}</p></div>
          <div class="item"><h3>Кофеин</h3><p>${summary.caffeine}</p></div>
          <div class="item"><h3>Связки и сухожилия</h3><p>${summary.injuryFocus}</p></div>
          <div class="item"><h3>Ключевые маркеры</h3><div class="tag-row">${markerTags}</div></div>
        </div>
      </div>
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>Правила AI Coach</h2>
            <p>Эти правила добавлены в рекомендации после тренировки.</p>
          </div>
        </div>
        <div class="list">
          ${renderRuleGroup("Тренировки", rules.workoutDecision)}
          ${renderRuleGroup("Питание", rules.nutritionDecision)}
          ${renderRuleGroup("Добавки", rules.supplementsDecision)}
          <div class="item"><h3>Маркеры</h3>${markers.map((marker) => `<p><b>${marker.gene}</b> · ${marker.snp} · ${marker.result}. ${marker.impact}</p>`).join("")}</div>
        </div>
      </div>
    </section>
  `;
}

function renderRuleGroup(title, items = []) {
  return `<div class="item"><h3>${title}</h3>${items.map((item) => `<p>${item}</p>`).join("")}</div>`;
}

function renderWorkout() {
  if (!activeSession) {
    const day = todayDay();
    return `
      <section class="panel pad">
        <div class="section-title">
          <div>
            <h2>Текущая тренировка</h2>
            <p>Готово к старту: ${day.title}</p>
          </div>
        </div>
        ${renderWorkoutDayPicker(day.id)}
        <div style="height:12px"></div>
        <button class="primary" data-action="start-workout">Начать тренировку</button>
      </section>
    `;
  }

  return `
    <section class="grid">
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>${activeSession.dayTitle}</h2>
            <p>Фиксируй факт по каждому подходу. RPE 1-10 влияет на следующую нагрузку.</p>
          </div>
        </div>
        ${renderTimerPanel()}
        <div style="height:12px"></div>
        <div class="list">
          ${activeSession.exercises.map(renderActiveExercise).join("")}
        </div>
        <div style="height:12px"></div>
        <div class="actions">
          <button class="primary" data-action="finish-workout">Завершить тренировку</button>
          <button class="danger" data-action="cancel-workout">Отменить тренировку</button>
        </div>
      </div>
    </section>
  `;
}

function renderTimerPanel() {
  const rest = activeRestInfo();
  return `
    <div class="timer-sticky">
      <div class="timer-grid">
        <div class="timer-card">
          <span>Время тренировки</span>
          <strong data-elapsed data-started-at="${activeSession.startedAt}">${formatDuration(elapsedWorkoutSeconds())}</strong>
        </div>
        <div class="timer-card ${rest ? "active" : ""}">
          <span>Пауза между подходами</span>
          <strong data-rest-left>${rest ? formatDuration(rest.remaining) : "00:00"}</strong>
          <small data-rest-label>${rest ? `${rest.exerciseName} · ${formatDuration(rest.duration)}` : "отметь подход или нажми «Пауза»"}</small>
        </div>
        <button class="ghost timer-reset" data-action="clear-rest">${rest ? "Сбросить паузу" : "Без паузы"}</button>
      </div>
    </div>
  `;
}

function elapsedWorkoutSeconds() {
  if (!activeSession?.startedAt) return 0;
  return Math.max(0, Math.round((Date.now() - new Date(activeSession.startedAt).getTime()) / 1000));
}

function activeRestInfo() {
  if (!activeRestTimer) return null;
  const elapsed = Math.max(0, Math.round((Date.now() - activeRestTimer.startedAt) / 1000));
  const duration = Number(activeRestTimer.duration) || 90;
  const remaining = Math.max(0, duration - elapsed);
  const exercise = activeSession?.exercises.find((item) => item.id === activeRestTimer.exerciseId);
  const exerciseName = exercise ? exerciseById(exercise.exerciseId).name : "Пауза";
  return { ...activeRestTimer, elapsed, duration, remaining, exerciseName };
}

function ensureTimerLoop() {
  if (!activeSession) {
    if (timerLoop) clearInterval(timerLoop);
    timerLoop = null;
    return;
  }
  if (!timerLoop) timerLoop = setInterval(updateTimers, 1000);
  updateTimers();
}

function updateTimers() {
  const elapsedNode = document.querySelector("[data-elapsed]");
  if (elapsedNode) elapsedNode.textContent = formatDuration(elapsedWorkoutSeconds());

  const rest = activeRestInfo();
  const restNode = document.querySelector("[data-rest-left]");
  const restLabel = document.querySelector("[data-rest-label]");
  if (restNode) restNode.textContent = rest ? formatDuration(rest.remaining) : "00:00";
  if (restLabel) {
    restLabel.textContent = rest
      ? `${rest.exerciseName} · ${rest.remaining > 0 ? "осталось" : "готово"} из ${formatDuration(rest.duration)}`
      : "отметь подход или нажми «Пауза»";
  }
}

function startRestTimer(exerciseId) {
  const item = activeSession?.exercises.find((exercise) => exercise.id === exerciseId);
  if (!item) return;
  activeRestTimer = {
    exerciseId,
    startedAt: Date.now(),
    duration: Number(item.rest) || 90
  };
}

function clearRestTimer() {
  activeRestTimer = null;
  render();
}

function renderActiveExercise(item) {
  const ex = exerciseById(item.exerciseId);
  return `
    <article class="exercise-block" data-session-exercise="${item.id}">
      <div class="exercise-title">
        <div>
          <h3>${ex.name}</h3>
          <p>${ex.muscle} · ${item.rest} сек отдыха · ${ex.equipment}</p>
        </div>
        <button class="ghost" data-action="skip-exercise" data-id="${item.id}">${item.skipped ? "Вернуть" : "Пропустить"}</button>
      </div>
      <p>${ex.technique}</p>
      ${renderSessionReplacement(item)}
      <div class="set-table ${item.skipped ? "hide-small" : ""}">
        <div class="set-row header">
          <span>#</span><span>План кг</span><span>Факт кг</span><span>План</span><span>Факт</span><span>✓</span>
        </div>
        ${item.sets.map((set, index) => renderSetRow(item.id, set, index)).join("")}
      </div>
      <div class="range-wrap">
        <input type="range" min="1" max="10" value="${item.rpe}" data-action="set-rpe" data-id="${item.id}" />
        <b>RPE ${item.rpe}</b>
      </div>
      <div class="field">
        <input placeholder="Комментарий к упражнению" value="${escapeAttr(item.comment)}" data-action="set-comment" data-id="${item.id}" />
      </div>
      <div class="actions">
        <button class="secondary" data-action="add-set" data-id="${item.id}">+ Подход</button>
        <button class="secondary" data-action="start-rest" data-id="${item.id}">Пауза ${formatDuration(Number(item.rest))}</button>
        <button class="danger" data-action="remove-set" data-id="${item.id}">Удалить подход</button>
      </div>
    </article>
  `;
}

function renderSetRow(exerciseId, set, index) {
  return `
    <div class="set-row" data-set="${set.id}">
      <b>${index + 1}</b>
      <input inputmode="decimal" value="${set.plannedWeight}" readonly />
      <input inputmode="decimal" value="${set.actualWeight}" data-action="update-set" data-id="${exerciseId}" data-set="${set.id}" data-field="actualWeight" />
      <input inputmode="numeric" value="${set.plannedReps}" readonly />
      <input inputmode="numeric" value="${set.actualReps}" data-action="update-set" data-id="${exerciseId}" data-set="${set.id}" data-field="actualReps" />
      <button class="check ${set.done ? "done" : ""}" data-action="toggle-set" data-id="${exerciseId}" data-set="${set.id}">✓</button>
    </div>
  `;
}

function replacementGroup(exercise) {
  const primary = String(exercise?.muscle || "").split("/")[0].trim();
  return ({"ноги": "квадрицепс", "плечи": "передняя дельта", "ягодицы": "задняя цепь"})[primary] || primary;
}

function sessionReplacementOptions(item) {
  const group = replacementGroup(exerciseById(item.exerciseId));
  const used = new Set(activeSession.exercises.filter(other => other.id !== item.id).map(other => other.exerciseId));
  return state.exercises.filter(ex => replacementGroup(ex) === group && !used.has(ex.id));
}

function renderSessionReplacement(item) {
  const options = sessionReplacementOptions(item);
  return `<div class="field">
    <label for="replacement-${item.id}">Упражнение на сегодня</label>
    <select id="replacement-${item.id}" data-action="replace-session-exercise" data-id="${item.id}">
      ${options.map(ex => `<option value="${ex.id}" ${ex.id === item.exerciseId ? "selected" : ""}>${escapeHtml(ex.name)} · ${escapeHtml(ex.equipment)}</option>`).join("")}
    </select>
    ${item.temporaryReplacement ? `<p class="muted-note">Замена на одну тренировку</p>` : ""}
  </div>`;
}

function replaceSessionExercise(itemId, exerciseId) {
  const item = activeSession?.exercises.find(ex => ex.id === itemId);
  if (!item || exerciseId === item.exerciseId) return;
  if (!sessionReplacementOptions(item).some(ex => ex.id === exerciseId)) return;
  const pending = item.sets.filter(set => !set.done);
  if (!pending.length) { window.alert("Все подходы выполнены. Добавь подход для замены упражнения."); render(); return; }
  const completed = item.sets.filter(set => set.done);
  const target = completed.length ? { ...item, id: crypto.randomUUID(), sets: pending, comment: "" } : item;
  if (completed.length) {
    item.sets = completed;
    activeSession.exercises.splice(activeSession.exercises.indexOf(item) + 1, 0, target);
  }
  const previous = exerciseById(item.exerciseId);
  Object.assign(target, { exerciseId, temporaryReplacement: true, skipped: false, rpe: 7 });
  target.comment = `${target.comment ? target.comment + "; " : ""}Временная замена: ${previous.name}`;
  // Loads are not transferable between different machines or movements.
  target.sets = pending.map(set => ({ ...set, id: crypto.randomUUID(), plannedWeight: 0, actualWeight: 0, done: false }));
  activeRestTimer = null;
  render();
}

function renderProgram() {
  return `
    <section class="grid two">
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>${program().name}</h2>
            <p>Дни программы, упражнения, плановые подходы, повторы и веса.</p>
          </div>
          <button class="secondary" data-action="copy-week">Копия недели</button>
        </div>
        ${renderFrequencySelect()}
        <div style="height:12px"></div>
        ${renderReviewedPlan()}
        <div class="list">${orderedDays().map(renderProgramDay).join("")}</div>
      </div>
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>База упражнений</h2>
            <p>${state.exercises.length} упражнений с техникой, ошибками и заменами.</p>
          </div>
        </div>
        <div class="list">${state.exercises.map(renderExerciseCard).join("")}</div>
      </div>
    </section>
  `;
}

function renderProgramDay(day) {
  return `
    <article class="item">
      <div class="item-head">
        <div>
          <h3>День ${day.order}: ${day.title}</h3>
          <p>${day.focus}</p>
        </div>
        <button class="secondary" data-action="start-workout-day" data-day-id="${day.id}">Начать</button>
      </div>
      <div class="list" style="margin-top:10px">
        ${day.exercises.map((item) => {
          const ex = exerciseById(item.exerciseId);
          return `<div class="item">
            <h4>${ex.name}</h4>
            <p>${item.sets} × ${item.reps} · ${formatWeight(item.weight)} · отдых ${item.rest} сек</p>
            <p>${item.coachNotes}</p>
          </div>`;
        }).join("")}
      </div>
    </article>
  `;
}

function reviewedPlanDays() {
  const note = "RPE 7-8, запас 2-3 повтора. Вес записан в прежней системе учета; для гантелей уточни, указан вес пары или одной гантели.";
  const p = (id, sets, reps, weight, rest, extra = "") => planExercise(id, sets, reps, weight, rest, `${note} ${extra}`);
  return [
    { title: "Верх", focus: "грудь/спина/дельты/руки", exercises: [
      p("ex-bench", 3, "8-10", 47.5, 180, "Возврат жима после перерыва: первый выход RPE 7-8. Последний результат 50 кг 3×9 при RPE 9; снизь вес, если техника или запас повторов ухудшаются."),
      p("ex-row", 3, "10-12", 52.5, 150, "Сначала закрой все три подхода; 9 ноября третий не отмечен."),
      p("ex-lat-pulldown", 3, "10-12", 45, 120),
      p("ex-lateral-raise", 2, "12-15", 15, 90),
      p("ex-triceps-pushdown", 2, "12-15", 40, 90),
      p("ex-hammer-curl", 2, "10-15", 20, 90)
    ]},
    { title: "Низ", focus: "квадрицепс/задняя цепь/икры", exercises: [
      p("ex-hack-squat", 3, "8-12", 85, 180, "Последняя отдельная тренировка ног в отчете 22 октября. Первый выход после перерыва: RPE 6-7; при необходимости снизь вес."),
      p("ex-rdl", 3, "8-12", 60, 180, "Первый выход после перерыва: RPE 6-7, без отказа."),
      p("ex-leg-press", 2, "10-15", 100, 150),
      p("ex-seated-leg-curl", 3, "10-15", 40, 90),
      p("ex-calf-raise", 3, "12-15", 27.5, 90)
    ]},
    { title: "Фулбоди", focus: "ноги/плечи/спина/грудь", exercises: [
      p("ex-bulgarian-split-squat", 2, "10-12", 17.5, 150),
      p("ex-press", 3, "8-12", 30, 150),
      p("ex-one-arm-db-row", 3, "10-15", 17.5, 120),
      p("ex-incline-db-press", 2, "8-12", 35, 150, "Второй грудной жим за цикл. Сохраняй прежний способ учета веса гантелей."),
      p("ex-seated-leg-curl", 2, "12-15", 42.5, 90),
      p("ex-rear-delt-fly", 2, "12-15", 30, 90)
    ]}
  ];
}

function renderReviewedPlan() {
  if (program().reviewVersion === "2026-11-10") return `<p class="muted-note">План по отчету до 09.11.2026 применен. Между силовыми днями оставляй день отдыха.</p>`;
  return `<details><summary>План по отчету до 09.11.2026</summary>
    <p>3 дня: Верх / Низ / Фулбоди. Между силовыми днями - день отдыха. RPE 7-8; первый день ног после перерыва RPE 6-7. Рабочие веса предварительные, подбирай по технике и самочувствию.</p>
    <p>Генетический профиль сохранен как справочная информация: конкретные веса и упражнения выбраны по тренировкам. Интерпретация ACTN3 требует проверки исходного отчета.</p>
    ${reviewedPlanDays().map(day => `<h3>${day.title}</h3><ul>${day.exercises.map(p => `<li>${escapeHtml(exerciseById(p.exerciseId).name)}: ${p.sets} × ${p.reps}, ${p.weight} кг</li>`).join("")}</ul>`).join("")}
    <button class="secondary" data-action="apply-reviewed-plan">Применить план по отчету</button>
  </details><div style="height:12px"></div>`;
}

function applyReviewedPlan() {
  if (activeSession) { window.alert("Сначала заверши или отмени активную тренировку."); return; }
  const days = reviewedPlanDays();
  program().reviewBackup = structuredClone(state.workout_days);
  state.workout_days = days.map((day, i) => ({ ...day,
    id: orderedDays().find(old => old.title === day.title)?.id || crypto.randomUUID(),
    programId: program().id, order: i + 1,
    exercises: day.exercises.map(p => ({ ...p, rotationHoldUntil: state.workout_sessions.length + 6 }))
  }));
  Object.assign(program(), {name: "Верх / Низ / Фулбоди - блок по отчету", reviewVersion: "2026-11-10", currentDayIndex: 1});
  user().frequency = 3;
  saveState(); render();
}

function renderExerciseCard(ex) {
  return `
    <article class="item">
      <div class="item-head">
        <h3>${ex.name}</h3>
        <span class="tag">${ex.type}</span>
      </div>
      <p>${ex.muscle} · ${ex.equipment}</p>
      <p>${ex.technique}</p>
      <div class="tag-row">
        <span class="tag warn">ошибки: ${ex.mistakes}</span>
        ${ex.alternatives.map((alt) => `<span class="tag">${alt}</span>`).join("")}
      </div>
    </article>
  `;
}

function renderHistory() {
  const sessions = [...state.workout_sessions].sort((a, b) => new Date(b.finishedAt) - new Date(a.finishedAt));
  const volumes = sessions.slice().reverse().map((session) => session.volume);
  const exportRange = currentExportRange(sessions);
  return `
    <section class="grid two">
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>История и статистика</h2>
            <p>Сохранённые тренировки, объём, сила, пропущенные упражнения.</p>
          </div>
        </div>
        <div class="metric-row">
          ${metric("Всего", sessions.length, "тренировок")}
          ${metric("Объём", Math.round(totalVolume()), "суммарно")}
          ${metric("Макс", `${maxWorkingWeight()} кг`, "рабочий вес")}
          ${metric("Пропуски", skippedExercisesCount(), "упражнений")}
        </div>
        <div style="height:12px"></div>
        <div class="export-panel">
          <div class="field">
            <label>С даты</label>
            <input type="date" value="${escapeAttr(exportRange.from)}" data-action="set-export-range" data-field="from" />
          </div>
          <div class="field">
            <label>По дату</label>
            <input type="date" value="${escapeAttr(exportRange.to)}" data-action="set-export-range" data-field="to" />
          </div>
          <button class="secondary" data-action="export-history-pdf">PDF</button>
        </div>
        <div style="height:12px"></div>
        ${sessions.length ? `<div class="list">${sessions.map(renderHistoryRow).join("")}</div>` : `<div class="empty">История появится после завершения тренировки.</div>`}
      </div>
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>График прогресса</h2>
            <p>Динамика объёма по последним тренировкам.</p>
          </div>
        </div>
        ${renderMiniChart(volumes)}
        <div style="height:12px"></div>
        <div class="list">${exerciseProgress().map(renderProgressRow).join("") || `<div class="empty">Недостаточно данных.</div>`}</div>
      </div>
    </section>
  `;
}

function renderHistoryRow(session) {
  return `
    <article class="history-row">
      <div class="item-head">
        <div>
          <h3>${session.dayTitle}</h3>
          <p>${formatDate(session.finishedAt)}</p>
        </div>
        <span class="tag good">${Math.round(session.volume)} объём · ${formatDuration(session.durationSeconds || 0)}</span>
      </div>
      ${renderSessionSummary(session)}
    </article>
  `;
}

function currentExportRange(sessions = state.workout_sessions) {
  if (!sessions.length) return historyExportRange;
  const sorted = [...sessions].sort((a, b) => new Date(a.finishedAt) - new Date(b.finishedAt));
  return {
    from: historyExportRange.from || dateInputValue(sorted[0].finishedAt),
    to: historyExportRange.to || dateInputValue(sorted[sorted.length - 1].finishedAt)
  };
}

function setExportRange(fieldName, value) {
  if (!["from", "to"].includes(fieldName)) return;
  historyExportRange[fieldName] = value;
}

function sessionsInExportRange() {
  const range = currentExportRange(state.workout_sessions);
  const from = range.from ? new Date(`${range.from}T00:00:00`) : null;
  const to = range.to ? new Date(`${range.to}T23:59:59`) : null;
  return [...state.workout_sessions]
    .filter((session) => {
      const finishedAt = new Date(session.finishedAt);
      return (!from || finishedAt >= from) && (!to || finishedAt <= to);
    })
    .sort((a, b) => new Date(a.finishedAt) - new Date(b.finishedAt));
}

function exportHistoryPdf() {
  const sessions = sessionsInExportRange();
  if (!sessions.length) {
    window.alert("За выбранный период нет сохранённых тренировок.");
    return;
  }

  const reportWindow = window.open("", "_blank");
  if (!reportWindow) {
    window.alert("Браузер заблокировал окно отчёта. Разреши всплывающие окна и попробуй ещё раз.");
    return;
  }

  reportWindow.document.open();
  reportWindow.document.write(renderHistoryPdfDocument(sessions));
  reportWindow.document.close();
  reportWindow.focus();
  reportWindow.setTimeout(() => reportWindow.print(), 250);
}

function renderHistoryPdfDocument(sessions) {
  const range = currentExportRange(sessions);
  const total = sessions.reduce((sum, session) => sum + Number(session.volume || 0), 0);
  const skipped = sessions.flatMap((session) => sessionExercises(session.id)).filter((item) => item.skipped).length;
  const maxWeight = Math.max(0, ...sessions.flatMap((session) => sessionExercises(session.id))
    .flatMap((item) => setsFor(item.id))
    .filter((set) => set.done)
    .map((set) => Number(set.actualWeight)));

  return `<!doctype html>
    <html lang="ru">
      <head>
        <meta charset="utf-8" />
        <title>История тренировок CoachFit</title>
        <style>
          body { margin: 0; padding: 28px; color: #111827; font-family: Arial, sans-serif; }
          h1 { margin: 0 0 6px; font-size: 24px; }
          h2 { margin: 22px 0 8px; font-size: 18px; }
          h3 { margin: 16px 0 6px; font-size: 15px; }
          p { margin: 4px 0; color: #4b5563; }
          .meta, .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 16px 0; }
          .box { border: 1px solid #d1d5db; border-radius: 8px; padding: 10px; }
          .box b { display: block; color: #111827; font-size: 16px; }
          table { width: 100%; border-collapse: collapse; margin-top: 8px; page-break-inside: avoid; }
          th, td { border: 1px solid #d1d5db; padding: 7px; text-align: left; font-size: 12px; vertical-align: top; }
          th { background: #f3f4f6; color: #374151; }
          .session { page-break-inside: avoid; border-top: 2px solid #111827; padding-top: 10px; margin-top: 18px; }
          .muted { color: #6b7280; }
          @page { margin: 16mm; }
        </style>
      </head>
      <body>
        <h1>CoachFit · история тренировок</h1>
        <p>${escapeHtml(user().name)} · период ${escapeHtml(formatDateOnly(range.from))} — ${escapeHtml(formatDateOnly(range.to))}</p>
        <div class="metrics">
          <div class="box"><b>${sessions.length}</b><span>тренировок</span></div>
          <div class="box"><b>${Math.round(total)}</b><span>общий объём</span></div>
          <div class="box"><b>${maxWeight} кг</b><span>макс. рабочий вес</span></div>
          <div class="box"><b>${skipped}</b><span>пропущено упражнений</span></div>
        </div>
        ${sessions.map(renderHistoryPdfSession).join("")}
      </body>
    </html>`;
}

function renderHistoryPdfSession(session) {
  const items = sessionExercises(session.id);
  return `
    <section class="session">
      <h2>${escapeHtml(session.dayTitle)} · ${escapeHtml(formatDate(session.finishedAt))}</h2>
      <p>Длительность: ${escapeHtml(formatDuration(session.durationSeconds || 0))} · объём: ${Math.round(Number(session.volume || 0))}</p>
      ${items.map(renderHistoryPdfExercise).join("")}
    </section>
  `;
}

function renderHistoryPdfExercise(item) {
  const ex = exerciseById(item.exerciseId);
  const sets = setsFor(item.id);
  return `
    <h3>${escapeHtml(ex?.name || "Упражнение")} ${item.skipped ? "<span class=\"muted\">· пропущено</span>" : ""}</h3>
    <p>RPE: ${Number(item.rpe) || "—"}${item.comment ? ` · ${escapeHtml(item.comment)}` : ""}</p>
    <table>
      <thead><tr><th>#</th><th>План вес</th><th>Факт вес</th><th>План повт.</th><th>Факт повт.</th><th>Статус</th></tr></thead>
      <tbody>
        ${sets.map((set) => `
          <tr>
            <td>${set.setNumber}</td>
            <td>${Number(set.plannedWeight)} кг</td>
            <td>${Number(set.actualWeight)} кг</td>
            <td>${Number(set.plannedReps)}</td>
            <td>${Number(set.actualReps)}</td>
            <td>${set.done ? "выполнено" : "не выполнено"}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function renderProgressRow(item) {
  return `
    <div class="item">
      <div class="item-head">
        <h3>${item.name}</h3>
        <span class="tag">${item.max} кг</span>
      </div>
      <p>Динамика силы: ${item.trend >= 0 ? "+" : ""}${item.trend} кг · объём ${Math.round(item.volume)}</p>
      <div class="bar"><span style="width:${Math.min(100, Math.max(8, item.volume / 80))}%"></span></div>
    </div>
  `;
}

function renderProfile() {
  const profile = user();
  return `
    <section class="panel pad">
      <div class="section-title">
        <div>
          <h2>Профиль пользователя</h2>
          <p>Данные влияют на частоту, нагрузку и осторожность рекомендаций.</p>
        </div>
      </div>
      <form class="form-grid" data-form="profile">
        ${field("name", "Имя", profile.name)}
        ${field("age", "Возраст", profile.age, "number")}
        ${field("height", "Рост", profile.height, "number")}
        ${field("weight", "Вес", profile.weight, "number")}
        ${field("waist", "Талия, см", profile.waist || "", "number")}
        ${field("sleepQuality", "Сон 1-10", profile.sleepQuality || "", "number")}
        <div class="field">
          <label>Цель</label>
          <select name="goal">${["набор массы", "сила", "жиросжигание", "поддержание формы"].map((value) => option(value, profile.goal)).join("")}</select>
        </div>
        <div class="field">
          <label>Аппетит</label>
          <select name="appetite">${["низкий", "средний", "высокий"].map((value) => option(value, profile.appetite)).join("")}</select>
        </div>
        <div class="field">
          <label>Уровень</label>
          <select name="level">${["новичок", "средний", "продвинутый"].map((value) => option(value, profile.level)).join("")}</select>
        </div>
        ${renderFrequencySelect()}
        <div class="field full">
          <label>Ограничения и травмы</label>
          <textarea name="limitations">${profile.limitations}</textarea>
        </div>
      </form>
    </section>
  `;
}

function renderAdmin() {
  return `
    <section class="grid two">
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>Админка программы</h2>
            <p>Создание дней, добавление упражнений, настройка подходов, повторений и веса.</p>
          </div>
        </div>
        <div class="actions">
          <button class="secondary" data-action="add-day">+ День</button>
          <button class="secondary" data-action="add-exercise-to-day">+ Упражнение в день</button>
          <button class="ghost" data-action="reset-demo">Сброс демо</button>
        </div>
        <div style="height:12px"></div>
        <div class="list">${orderedDays().map(renderAdminDay).join("")}</div>
      </div>
      <div class="panel pad">
        <div class="section-title">
          <div>
            <h2>Шаблоны</h2>
            <p>Для MVP шаблон хранится в программе и копируется на следующую неделю.</p>
          </div>
        </div>
        <div class="item">
          <h3>${program().template}</h3>
          <p>${programFrequency()} силовых дня. Меняй частоту в профиле или программе: приложение перестроит сплит, а историю тренировок оставит на месте.</p>
        </div>
      </div>
    </section>
  `;
}

function renderAdminDay(day) {
  return `
    <article class="item">
      <div class="field">
        <label>День ${day.order}</label>
        <input value="${escapeAttr(day.title)}" data-action="update-day-title" data-id="${day.id}" />
      </div>
      <div class="list" style="margin-top:10px">
        ${day.exercises.map((item) => {
          const ex = exerciseById(item.exerciseId);
          return `<div class="admin-exercise">
            <input value="${escapeAttr(ex.name)}" readonly />
            <input value="${item.sets}" data-action="update-plan" data-day="${day.id}" data-id="${item.id}" data-field="sets" />
            <input value="${item.reps}" data-action="update-plan" data-day="${day.id}" data-id="${item.id}" data-field="reps" />
            <input class="hide-small" value="${item.weight}" data-action="update-plan" data-day="${day.id}" data-id="${item.id}" data-field="weight" />
          </div>`;
        }).join("")}
      </div>
    </article>
  `;
}

function renderRecommendation(rec) {
  const canApply = rec.replacements?.length && !rec.appliedAt;
  return `
    <div class="list">
      <div class="item"><h3>Хорошо</h3><p>${rec.good}</p></div>
      <div class="item"><h3>Спад</h3><p>${rec.drop}</p></div>
      <div class="item">
        <h3>Следующий план</h3>
        <p>${rec.nextPlan}</p>
        <p class="muted-note">Веса и повторы обновляются автоматически после завершения тренировки. Замены и смена схемы применяются вручную.</p>
      </div>
      <div class="tag-row">
        ${rec.replacements.map((item) => `<span class="tag warn">замена: ${item}</span>`).join("") || `<span class="tag good">упражнения оставить</span>`}
      </div>
      ${canApply ? `<button class="secondary" data-action="apply-recommendation" data-rec-id="${rec.id}">Применить рекомендации в программу</button>` : ""}
      ${rec.appliedAt ? `<span class="tag good">применено в программу</span>` : ""}
    </div>
  `;
}

function renderSessionSummary(session) {
  const items = sessionExercises(session.id);
  return `<div class="tag-row">${items.map((item) => {
    const ex = exerciseById(item.exerciseId);
    return `<span class="tag ${item.skipped ? "bad" : "good"}">${ex.name}: ${item.skipped ? "пропуск" : `${Math.round(item.volume)} объём`}</span>`;
  }).join("")}</div>`;
}

function renderMiniChart(values) {
  const safe = values.slice(-8);
  const max = Math.max(...safe, 1);
  if (!safe.length) return `<div class="empty">График появится после первой тренировки.</div>`;
  return `<div class="mini-chart">${safe.map((value) => `<span style="height:${Math.max(8, (value / max) * 100)}%"></span>`).join("")}</div>`;
}

function metric(label, value, caption) {
  return `<div class="metric"><b>${value}</b><span>${label} · ${caption}</span></div>`;
}

function field(name, label, value, type = "text") {
  return `<div class="field"><label>${label}</label><input name="${name}" type="${type}" value="${escapeAttr(value)}" /></div>`;
}

function option(value, selected) {
  return `<option value="${value}" ${value === selected ? "selected" : ""}>${value}</option>`;
}

function bindEvents() {
  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      activeTab = button.dataset.tab;
      render();
    });
  });

  document.querySelectorAll("[data-action]").forEach((element) => {
    const action = element.dataset.action;
    if (["select-workout-day", "change-frequency", "replace-session-exercise"].includes(action)) {
      element.addEventListener("change", handleAction);
    } else if (["update-set", "set-rpe", "set-comment", "update-day-title", "update-plan", "set-export-range"].includes(action)) {
      element.addEventListener("input", handleAction);
    } else {
      element.addEventListener("click", handleAction);
    }
  });

  const profileForm = document.querySelector("[data-form='profile']");
  if (profileForm) {
    profileForm.addEventListener("input", () => {
      const data = new FormData(profileForm);
      Object.assign(user(), {
        name: data.get("name"),
        age: Number(data.get("age")),
        height: Number(data.get("height")),
        weight: Number(data.get("weight")),
        waist: Number(data.get("waist")),
        sleepQuality: Number(data.get("sleepQuality")),
        goal: data.get("goal"),
        appetite: data.get("appetite"),
        level: data.get("level"),
        frequency: programFrequency(),
        limitations: data.get("limitations")
      });
      saveState();
    });
  }
}

function handleAction(event) {
  const target = event.currentTarget;
  const action = target.dataset.action;
  const handlers = {
    "start-workout": startWorkout,
    "start-workout-day": () => startWorkout(target.dataset.dayId),
    "select-workout-day": () => selectWorkoutDay(target.value),
    "change-frequency": () => changeProgramFrequency(target.value),
    "replace-session-exercise": () => replaceSessionExercise(target.dataset.id, target.value),
    "set-export-range": () => setExportRange(target.dataset.field, target.value),
    "export-history-pdf": exportHistoryPdf,
    "apply-recommendation": () => applyRecommendationById(target.dataset.recId),
    "apply-reviewed-plan": applyReviewedPlan,
    "finish-workout": finishWorkout,
    "cancel-workout": cancelWorkout,
    "skip-exercise": () => toggleSkip(target.dataset.id),
    "add-set": () => addSet(target.dataset.id),
    "remove-set": () => removeSet(target.dataset.id),
    "start-rest": () => {
      startRestTimer(target.dataset.id);
      render();
    },
    "clear-rest": () => clearRestTimer(),
    "toggle-set": () => toggleSet(target.dataset.id, target.dataset.set),
    "update-set": () => updateSet(target.dataset.id, target.dataset.set, target.dataset.field, target.value),
    "set-rpe": () => updateActiveExercise(target.dataset.id, { rpe: Number(target.value) }),
    "set-comment": () => updateActiveExercise(target.dataset.id, { comment: target.value }),
    "copy-week": copyWeek,
    "add-day": addDay,
    "add-exercise-to-day": addExerciseToDay,
    "reset-demo": resetDemo,
    "update-day-title": () => updateDayTitle(target.dataset.id, target.value),
    "update-plan": () => updatePlan(target.dataset.day, target.dataset.id, target.dataset.field, target.value)
  };
  handlers[action]?.();
}

function selectWorkoutDay(dayId) {
  setCurrentDay(dayId);
  render();
}

function changeProgramFrequency(value) {
  const frequency = Number(value);
  if (!frequencyOptions().includes(frequency)) return;
  applyProgramTemplate(frequency);
  activeSession = null;
  activeRestTimer = null;
  saveState();
  render();
}

function applyProgramTemplate(frequency) {
  const template = programTemplate(frequency);
  const weightsByExercise = new Map();
  orderedDays().forEach((day) => {
    day.exercises.forEach((item) => {
      if (Number(item.weight) > 0) weightsByExercise.set(item.exerciseId, Number(item.weight));
    });
  });

  const currentProgram = program();
  currentProgram.name = template.name;
  currentProgram.template = template.template;
  currentProgram.currentDayIndex = Math.min(currentProgram.currentDayIndex || 0, template.days.length - 1);

  state.workout_days = template.days.map((day, index) => ({
    id: crypto.randomUUID(),
    programId: currentProgram.id,
    order: index + 1,
    title: day.title,
    focus: day.focus,
    exercises: day.exercises.map((item) => ({
      ...item,
      id: crypto.randomUUID(),
      weight: weightsByExercise.get(item.exerciseId) ?? item.weight
    }))
  }));

  user().frequency = frequency;
}

function startWorkout(dayId) {
  const day = dayById(dayId) || todayDay();
  const previousDayIndex = program().currentDayIndex;
  setCurrentDay(day.id);
  activeRestTimer = null;
  activeSession = {
    id: crypto.randomUUID(),
    dayId: day.id,
    dayTitle: day.title,
    previousDayIndex,
    startedAt: new Date().toISOString(),
    exercises: day.exercises.map((item) => ({
      id: crypto.randomUUID(),
      planExerciseId: item.id,
      exerciseId: item.exerciseId,
      rest: item.rest,
      skipped: false,
      rpe: 7,
      comment: "",
      sets: Array.from({ length: Number(item.sets) }, () => ({
        id: crypto.randomUUID(),
        plannedWeight: Number(item.weight),
        actualWeight: Number(item.weight),
        plannedReps: targetReps(item.reps),
        actualReps: targetReps(item.reps),
        done: false
      }))
    }))
  };
  activeTab = "workout";
  render();
}

function finishWorkout() {
  if (!activeSession) return;
  const finishedAt = new Date().toISOString();
  const session = {
    id: activeSession.id,
    userId: user().id,
    programId: program().id,
    workoutDayId: activeSession.dayId,
    dayTitle: activeSession.dayTitle,
    startedAt: activeSession.startedAt,
    finishedAt,
    durationSeconds: Math.round((new Date(finishedAt) - new Date(activeSession.startedAt)) / 1000),
    volume: 0,
    completed: true
  };

  activeSession.exercises.forEach((item, order) => {
    const volume = item.skipped ? 0 : item.sets.filter((set) => set.done).reduce((sum, set) => sum + Number(set.actualWeight) * Number(set.actualReps), 0);
    session.volume += volume;
    const sessionExercise = {
      id: item.id,
      sessionId: session.id,
      exerciseId: item.exerciseId,
      order,
      temporaryReplacement: Boolean(item.temporaryReplacement),
      skipped: item.skipped,
      rpe: Number(item.rpe),
      comment: item.comment,
      volume
    };
    state.workout_session_exercises.push(sessionExercise);
    item.sets.forEach((set, setIndex) => {
      state.workout_sets.push({
        id: set.id,
        sessionExerciseId: item.id,
        setNumber: setIndex + 1,
        plannedWeight: Number(set.plannedWeight),
        actualWeight: Number(set.actualWeight),
        plannedReps: Number(set.plannedReps),
        actualReps: Number(set.actualReps),
        done: Boolean(set.done)
      });
    });
  });

  state.workout_sessions.push(session);
  const recommendation = analyzeSession(session.id);
  state.trainer_recommendations.push(recommendation);
  advanceProgramDay();
  activeSession = null;
  activeRestTimer = null;
  activeTab = "home";
  saveState();
  render();
}

function cancelWorkout() {
  if (!activeSession) return;
  const confirmed = window.confirm("Отменить тренировку? Данные этой незавершённой сессии не сохранятся.");
  if (!confirmed) return;
  if (Number.isInteger(activeSession.previousDayIndex)) {
    program().currentDayIndex = activeSession.previousDayIndex;
    saveState();
  }
  activeSession = null;
  activeRestTimer = null;
  activeTab = "workout";
  render();
}

function analyzeSession(sessionId) {
  const items = sessionExercises(sessionId);
  const session = state.workout_sessions.find((item) => item.id === sessionId);
  const day = state.workout_days.find((item) => item.id === session?.workoutDayId)
    || state.workout_days.find((item) => item.title === session?.dayTitle);
  const nextWeights = [];
  const replacements = [];
  const drops = [];
  const wins = [];
  const genetic = geneticProfile();

  items.forEach((item) => {
    const ex = exerciseById(item.exerciseId);
    const sets = setsFor(item.id);
    const plannedDone = !item.skipped && sets.every((set) => set.done && Number(set.actualReps) >= Number(set.plannedReps));
    const avgRpe = Number(item.rpe);
    const doneSets = sets.filter((set) => set.done);
    const actualWorkingWeight = doneSets.length
      ? doneSets.reduce((sum, set) => sum + Number(set.actualWeight), 0) / doneSets.length
      : Number(sets[0]?.actualWeight || 0);
    const plannedWeight = Number(sets[0]?.plannedWeight || 0);
    const baseWeight = actualWorkingWeight > 0 ? actualWorkingWeight : plannedWeight;
    let nextWeight = baseWeight;
    let nextReps = sets[0]?.plannedReps || 0;
    let note = "оставить";

    if (item.skipped) {
      drops.push(`${ex.name} пропущено`);
      if (consecutiveSkips(item.exerciseId) >= 2) {
        replacements.push(rotationRecommendation(ex, day, "2 пропуска подряд"));
      }
    } else if (plannedDone && avgRpe < 8) {
      nextWeight = roundWeight(baseWeight * 1.035);
      note = "увеличить";
      wins.push(`${ex.name}: план выполнен легко`);
    } else if (plannedDone && avgRpe <= 9) {
      note = "оставить вес";
      wins.push(`${ex.name}: рабочая нагрузка подобрана верно`);
    } else {
      if (avgRpe >= 9) {
        nextWeight = roundWeight(baseWeight * 0.96);
        note = "снизить вес";
      } else {
        nextReps = Math.max(4, nextReps - 1);
        note = "снизить повторы";
      }
      drops.push(`${ex.name}: план не закрыт`);
    }

    if (plateauCount(item.exerciseId) >= 3) {
      replacements.push(rotationRecommendation(ex, day, "плато 3 тренировки"));
    }

    nextWeights.push(`${ex.name}: ${formatWeight(nextWeight)}, ${sets.length}×${nextReps} (${note})`);
  });

  const highRpeCount = items.filter((item) => Number(item.rpe) >= 9).length;
  const summary = genetic?.geneticCoachSummary || {};
  const rules = genetic?.coachRules || {};
  const markers = genetic?.markers || [];
  const markerImpact = (gene) => markers.find((marker) => marker.gene === gene)?.impact;
  const geneticAdvice = [
    summary.bestRepRange ? `ACTN3: ${summary.bestRepRange}; ${markerImpact("ACTN3") || "меньше частых 1ПМ."}` : "",
    summary.progression || "Плавная прогрессия 2.5-5%.",
    summary.cardio || "Zone 2 2-3 раза в неделю.",
    `FTO: ${markerImpact("FTO") || "контроль аппетита и талии"}. Текущая талия ${user().waist || "—"} см, аппетит ${user().appetite || "—"}.`,
    `CYP1A2: ${summary.caffeine || "кофеин перед тренировкой допустим"}.`,
    `COL5A1: ${markerImpact("COL5A1") || summary.injuryFocus || "беречь связки/сухожилия."}`,
    rules.nutritionDecision?.[0] || "",
    rules.supplementsDecision?.[0] || ""
  ].filter(Boolean);
  const coachComment = (highRpeCount >= 2
    ? "Много RPE 9-10. Следующую тренировку лучше сделать разгрузочной: минус 7-10% веса и без отказа."
    : "План обновлён по фактическим повторам и RPE. Держи технику и не гони вес быстрее восстановления.")
    + (genetic ? ` ${geneticAdvice.join(" ")}` : "");

  applyRecommendationToProgram(sessionId, items);

  return {
    id: crypto.randomUUID(),
    userId: user().id,
    sessionId,
    createdAt: new Date().toISOString(),
    good: wins.length ? wins.join("; ") : "Ты зафиксировал данные, теперь система может точнее подбирать нагрузку.",
    drop: drops.length ? drops.join("; ") : "Критичных спадов нет.",
    nextPlan: `${nextWeights.join("; ")}. Дополнительно: ${geneticAdvice.slice(0, 2).join(" ")}`,
    replacements: uniqueList(replacements),
    coachComment
  };
}

function rotationRecommendation(exercise, day, reason) {
  const plan = day?.exercises.find(p => p.exerciseId === exercise.id);
  if (Number(plan?.rotationHoldUntil || 0) > state.workout_sessions.length) return null;
  const candidate = findRotationExercise(exercise, day);
  if (!candidate) return null;
  return `${exercise.name} → ${candidate.name} (${reason})`;
}

function findRotationExercise(exercise, day) {
  const usedExerciseIds = new Set(day?.exercises.map((item) => item.exerciseId) || []);
  const alternativeNames = new Set(exercise.alternatives || []);
  const sourceTokens = muscleTokens(exercise.muscle);
  const scored = state.exercises
    .filter((candidate) => candidate.id !== exercise.id && !usedExerciseIds.has(candidate.id)
      && candidate.type === exercise.type
      && muscleTokens(candidate.muscle).some(token => sourceTokens.includes(token)))
    .map((candidate) => {
      const candidateTokens = muscleTokens(candidate.muscle);
      const overlap = candidateTokens.filter((token) => sourceTokens.includes(token)).length;
      const isNamedAlternative = alternativeNames.has(candidate.name);
      const sameType = candidate.type === exercise.type;
      const alreadyInDay = usedExerciseIds.has(candidate.id);
      const score = (overlap * 4) + (sameType ? 3 : 0) + (isNamedAlternative ? 6 : 0) - (alreadyInDay ? 5 : 0);
      return { candidate, score, alreadyInDay };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || Number(a.alreadyInDay) - Number(b.alreadyInDay));
  return scored[0]?.candidate || null;
}

function muscleTokens(value) {
  return String(value || "")
    .toLowerCase()
    .split(/[\/,\s]+/)
    .map((token) => token.trim())
    .filter(Boolean);
}

function uniqueList(items) {
  return [...new Set(items.filter(Boolean))];
}

function applyRecommendationToProgram(sessionId, items) {
  const session = state.workout_sessions.find((item) => item.id === sessionId);
  const day = state.workout_days.find((item) => item.id === session?.workoutDayId);

  items.forEach((sessionExercise) => {
    if (sessionExercise.skipped || sessionExercise.temporaryReplacement) return;
    const sets = setsFor(sessionExercise.id);
    const plannedDone = sets.every((set) => set.done && Number(set.actualReps) >= Number(set.plannedReps));
    const plan = day?.exercises.find((item) => item.exerciseId === sessionExercise.exerciseId);
    if (!plan) return;
    const doneSets = sets.filter((set) => set.done);
    const actualWorkingWeight = doneSets.length
      ? doneSets.reduce((sum, set) => sum + Number(set.actualWeight), 0) / doneSets.length
      : Number(sets[0]?.actualWeight || 0);
    const baseWeight = actualWorkingWeight > 0 ? actualWorkingWeight : Number(plan.weight);
    if (plannedDone && Number(sessionExercise.rpe) < 8) plan.weight = roundWeight(baseWeight * 1.035);
    if (plannedDone && Number(sessionExercise.rpe) >= 8 && Number(sessionExercise.rpe) <= 9) plan.weight = roundWeight(baseWeight);
    if (!plannedDone && Number(sessionExercise.rpe) >= 9) plan.weight = roundWeight(baseWeight * 0.96);
    if (!plannedDone && Number(sessionExercise.rpe) < 9) {
      plan.weight = roundWeight(baseWeight);
      plan.reps = Math.max(4, targetReps(plan.reps) - 1);
    }
  });
}

function applyRecommendationById(recommendationId) {
  const recommendation = state.trainer_recommendations.find((item) => item.id === recommendationId);
  if (!recommendation || recommendation.appliedAt) return;
  const session = state.workout_sessions.find((item) => item.id === recommendation.sessionId);
  const day = state.workout_days.find((item) => item.id === session?.workoutDayId)
    || state.workout_days.find((item) => item.title === session?.dayTitle);
  if (!day) {
    window.alert("Не удалось найти день программы для этой рекомендации.");
    return;
  }

  let appliedCount = 0;
  recommendation.replacements.forEach((text) => {
    if (text.includes("→")) {
      appliedCount += applyExerciseReplacement(day, text);
      return;
    }
    if (text.includes("сменить схему")) {
      appliedCount += applySchemeChange(day, text);
    }
  });

  if (!appliedCount) {
    window.alert("Для этой рекомендации нет изменений, которые можно применить автоматически.");
    return;
  }

  recommendation.appliedAt = new Date().toISOString();
  saveState();
  activeTab = "program";
  render();
}

function applyExerciseReplacement(day, recommendationText) {
  const [rawCurrent, rawNext] = recommendationText.split("→").map((part) => part.trim());
  const currentName = rawCurrent.replace(/^замена:\s*/i, "");
  const nextName = rawNext.replace(/\s*\(.+\)\s*$/, "");
  const plan = day.exercises.find((item) => exerciseById(item.exerciseId)?.name === currentName);
  const nextExercise = state.exercises.find((exercise) => exercise.name === nextName);
  if (!plan || !nextExercise) return 0;
  if (day.exercises.some(item => item !== plan && item.exerciseId === nextExercise.id)
    || nextExercise.type !== exerciseById(plan.exerciseId).type
    || !muscleTokens(nextExercise.muscle).some(token => muscleTokens(exerciseById(plan.exerciseId).muscle).includes(token))) return 0;
  plan.exerciseId = nextExercise.id;
  plan.weight = 0;
  plan.rotationHoldUntil = state.workout_sessions.length + 6;
  plan.coachNotes = `Замена по рекомендации тренера: вместо ${currentName}. ${plan.coachNotes}`;
  return 1;
}

function applySchemeChange(day, recommendationText) {
  const exerciseName = recommendationText.split(":")[0].trim();
  const plan = day.exercises.find((item) => exerciseById(item.exerciseId)?.name === exerciseName);
  if (!plan) return 0;
  plan.sets = 3;
  plan.reps = 10;
  plan.coachNotes = `Схема изменена по рекомендации тренера: 3×10 для выхода из плато. ${plan.coachNotes}`;
  return 1;
}

function toggleSkip(id) {
  const item = activeSession.exercises.find((exercise) => exercise.id === id);
  item.skipped = !item.skipped;
  render();
}

function addSet(id) {
  const item = activeSession.exercises.find((exercise) => exercise.id === id);
  const last = item.sets[item.sets.length - 1];
  item.sets.push({ ...last, id: crypto.randomUUID(), done: false });
  render();
}

function removeSet(id) {
  const item = activeSession.exercises.find((exercise) => exercise.id === id);
  if (item.sets.length > 1) item.sets.pop();
  render();
}

function toggleSet(exerciseId, setId) {
  const set = activeSession.exercises.find((item) => item.id === exerciseId).sets.find((item) => item.id === setId);
  set.done = !set.done;
  if (set.done) startRestTimer(exerciseId);
  render();
}

function updateSet(exerciseId, setId, fieldName, value) {
  const set = activeSession.exercises.find((item) => item.id === exerciseId).sets.find((item) => item.id === setId);
  set[fieldName] = Number(value);
}

function updateActiveExercise(id, patch) {
  Object.assign(activeSession.exercises.find((item) => item.id === id), patch);
}

function updateDayTitle(id, title) {
  state.workout_days.find((day) => day.id === id).title = title;
  saveState();
}

function updatePlan(dayId, planId, fieldName, value) {
  const item = state.workout_days.find((day) => day.id === dayId).exercises.find((plan) => plan.id === planId);
  item[fieldName] = fieldName === "reps" ? value : Number(value);
  saveState();
}

function copyWeek() {
  program().template = `${program().name} · копия ${new Date().toLocaleDateString("ru-RU")}`;
  saveState();
  render();
}

function addDay() {
  const days = orderedDays();
  state.workout_days.push({
    id: crypto.randomUUID(),
    programId: program().id,
    order: days.length + 1,
    title: `День ${days.length + 1}`,
    focus: "фулбоди",
    exercises: [planExercise("ex-bench", 3, 10, 50, 90, "Настрой упражнение под клиента.")]
  });
  saveState();
  render();
}

function addExerciseToDay() {
  const day = orderedDays()[0];
  const used = new Set(day.exercises.map((item) => item.exerciseId));
  const next = state.exercises.find((item) => !used.has(item.id)) || state.exercises[0];
  day.exercises.push(planExercise(next.id, 3, 10, 30, 90, "Добавлено из админки."));
  saveState();
  render();
}

function resetDemo() {
  state = structuredClone(seed);
  activeSession = null;
  activeTab = "home";
  saveState();
  render();
}

function advanceProgramDay() {
  program().currentDayIndex = (program().currentDayIndex + 1) % orderedDays().length;
}

function consecutiveSkips(exerciseId) {
  const history = [...state.workout_session_exercises]
    .filter((item) => item.exerciseId === exerciseId)
    .sort((a, b) => new Date(state.workout_sessions.find((s) => s.id === b.sessionId).finishedAt) - new Date(state.workout_sessions.find((s) => s.id === a.sessionId).finishedAt));
  let count = 0;
  for (const item of history) {
    if (!item.skipped) break;
    count += 1;
  }
  return count;
}

function plateauCount(exerciseId) {
  const history = [...state.workout_session_exercises]
    .filter((item) => item.exerciseId === exerciseId && !item.skipped)
    .slice(-4);
  if (history.length < 4) return 0;
  const volumes = history.map((item) => item.volume);
  const last = volumes[volumes.length - 1];
  return last > 0 && history.every(item => Number(item.rpe) >= 8)
    && volumes.every((value) => Math.abs(value - last) < 1) ? 3 : 0;
}

function exerciseProgress() {
  return state.exercises.map((ex) => {
    const items = state.workout_session_exercises.filter((item) => item.exerciseId === ex.id && !item.skipped);
    const setRows = items.flatMap((item) => setsFor(item.id)).filter((set) => set.done);
    if (!setRows.length) return null;
    const max = Math.max(...setRows.map((set) => Number(set.actualWeight)));
    const volume = setRows.reduce((sum, set) => sum + Number(set.actualWeight) * Number(set.actualReps), 0);
    const first = setRows[0].actualWeight;
    const last = setRows[setRows.length - 1].actualWeight;
    return { name: ex.name, max, volume, trend: roundWeight(last - first) };
  }).filter(Boolean);
}

function totalVolume() {
  return state.workout_sessions.reduce((sum, session) => sum + Number(session.volume), 0);
}

function maxWorkingWeight() {
  const weights = state.workout_sets.filter((set) => set.done).map((set) => Number(set.actualWeight));
  return weights.length ? Math.max(...weights) : 0;
}

function skippedExercisesCount() {
  return state.workout_session_exercises.filter((item) => item.skipped).length;
}

function roundWeight(value) {
  return Math.round(value / 2.5) * 2.5;
}

function formatWeight(value) {
  return Number(value) > 0 ? `${value} кг` : "вес вписать";
}

function formatDate(value) {
  return new Date(value).toLocaleString("ru-RU", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

function dateInputValue(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDateOnly(value) {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString("ru-RU", { day: "2-digit", month: "short", year: "numeric" });
}

function formatDuration(totalSeconds) {
  const safeSeconds = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  if (!hours) return `${mm}:${ss}`;
  return `${hours}:${mm}:${ss}`;
}

function escapeAttr(value) {
  return String(value ?? "").replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

loadState().then((loadedState) => {
  state = loadedState;
  saveState();
  render();
});
