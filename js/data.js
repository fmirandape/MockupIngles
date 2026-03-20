// ============================================================
// DATA.JS — Banco de preguntas TOEFL & APTIS (B1 level)
// 3 versiones por sección por examen
// ============================================================

const AUDIO_BASE_OFFICIAL = '../Official Guide to the  TOEFL ¡BT Test 6 th Edition/Audios para navegador/';
const AUDIO_BASE_BARRON   = '../Barron practice ejercicios for the TOEFL (7th edicion)/AUDIOS/';

function audioUrl(base, file) {
  return encodeURI(base + file);
}

// ============================================================
// TOEFL DATA
// ============================================================
const TOEFL = {

  // ── READING ──────────────────────────────────────────────
  reading: [
    {
      version: 1,
      title: 'The Amazon Rainforest',
      passage: `The Amazon Rainforest, often called "the lungs of the Earth," covers approximately 5.5 million square kilometers across nine South American countries. This vast ecosystem is home to more than 10% of all species on Earth, including over 40,000 plant species, 1,300 bird species, and 3,000 types of fish. The diversity of life found within its boundaries is unparalleled anywhere else on the planet.

The rainforest plays a critical role in regulating the global climate. Through a process called transpiration, trees release enormous quantities of water vapor into the atmosphere, which then forms clouds and returns as rainfall. Scientists estimate that the Amazon generates approximately 20 billion tons of water per day. This "flying river" is essential not only for the local climate but also for agricultural regions across South America.

Despite its ecological importance, the Amazon faces severe threats from deforestation. Agricultural expansion, particularly for cattle ranching and soybean cultivation, has led to the clearing of millions of hectares of forest. Logging operations, both legal and illegal, further contribute to the destruction. According to recent satellite data, approximately 17% of the Amazon has been deforested over the last fifty years, with rates accelerating in recent decades.

Scientists warn that if deforestation continues at current rates, the Amazon could reach a "tipping point" beyond which it would be unable to sustain itself as a rainforest. At this threshold, large portions of the forest might convert to dry savanna—a transformation that would release billions of tons of stored carbon into the atmosphere, dramatically accelerating climate change. Conservation organizations and several South American governments have established protected areas and implemented monitoring programs to combat illegal deforestation, but experts argue that more comprehensive international cooperation is needed to preserve this irreplaceable ecosystem.

The indigenous communities who have lived in the Amazon for thousands of years are among its strongest protectors. Their traditional knowledge of the forest's medicinal plants and sustainable farming practices offers valuable insights for conservation efforts.`,
      questions: [
        { q: 'What does the passage describe as the primary climate function of Amazon trees?', options: ['Producing oxygen', 'Releasing water vapor that forms clouds and rainfall', 'Absorbing CO₂ from urban areas', 'Providing habitat for migratory birds'], correct: 1, explanation: 'The passage states trees "release enormous quantities of water vapor into the atmosphere, which then forms clouds and returns as rainfall" — this transpiration process is described as critical.' },
        { q: 'According to the passage, what percentage of the Amazon has been deforested in the last 50 years?', options: ['5%', '10%', '17%', '25%'], correct: 2, explanation: '"Approximately 17% of the Amazon has been deforested over the last fifty years."' },
        { q: 'The word "unparalleled" in paragraph 1 most closely means:', options: ['Extremely dangerous', 'Completely unique with no equal', 'Partially explored', 'Gradually increasing'], correct: 1, explanation: '"Unparalleled" means having no equal — used here to say no other place on Earth has such biodiversity.' },
        { q: 'What is the main idea of paragraph 3?', options: ['The Amazon generates billions of tons of water daily', 'Indigenous people protect the Amazon', 'Deforestation from agriculture and logging is threatening the Amazon', 'Scientists disagree about climate change'], correct: 2, explanation: 'Paragraph 3 focuses on "severe threats from deforestation" caused by agricultural expansion and logging.' },
        { q: 'What would happen if the Amazon reaches a "tipping point"?', options: ['Governments would immediately act', 'Indigenous communities would leave', 'The forest could transform into dry savanna and release stored carbon', 'Rainfall would increase significantly'], correct: 2, explanation: '"Large portions of the forest might convert to dry savanna—a transformation that would release billions of tons of stored carbon."' },
        { q: 'The word "threshold" in paragraph 4 refers to:', options: ['A legal document', 'A critical boundary or point of no return', 'A scientific tool', 'An ecosystem management type'], correct: 1, explanation: '"Threshold" is the critical point beyond which the Amazon cannot sustain itself — a boundary or limit.' },
        { q: 'Which activity contributes to Amazon deforestation according to the passage?', options: ['Water management', 'Indigenous farming practices', 'Cattle ranching and soybean farming', 'International conservation programs'], correct: 2, explanation: '"Agricultural expansion, particularly for cattle ranching and soybean cultivation" is explicitly cited.' },
        { q: "What is the author's attitude toward current conservation efforts?", options: ['Completely satisfied', 'They are sufficient', 'More international cooperation is needed', 'Indigenous knowledge is not useful'], correct: 2, explanation: '"Experts argue that more comprehensive international cooperation is needed to preserve this irreplaceable ecosystem."' },
        { q: 'What does the phrase "flying river" most likely refer to?', options: ['Flooding rivers in the Amazon basin', 'Birds migrating over the Amazon', 'The massive atmospheric water cycle generated by the forest', 'A scientific research aircraft'], correct: 2, explanation: '"Flying river" describes the 20 billion tons of water the Amazon generates daily through transpiration — water moving through the atmosphere.' },
        { q: 'What can be inferred about indigenous communities from the last paragraph?', options: ['They have caused significant deforestation', 'Their traditional knowledge could benefit conservation', 'They lack effective farming methods', 'They recently moved into the Amazon'], correct: 1, explanation: 'Their "traditional knowledge of the forest\'s medicinal plants and sustainable farming practices offers valuable insights for conservation efforts."' }
      ]
    },
    {
      version: 2,
      title: 'Roman Aqueducts',
      passage: `Among the greatest engineering achievements of the ancient world, Roman aqueducts stand as remarkable testimony to the ambition and technical skill of Roman civilization. These elaborate systems of channels, tunnels, and bridges transported fresh water from distant sources to cities across the Roman Empire, sustaining urban populations that would otherwise have been impossible to maintain.

The construction of Roman aqueducts began around 312 BCE with the Aqua Appia, which supplied water to the city of Rome itself. Over the following centuries, the Romans built eleven additional aqueducts for Rome alone, eventually delivering approximately 1,000 liters of water per person per day—a level of supply that many modern cities struggle to match even today. This extraordinary infrastructure enabled the Romans to build public baths, fountains, and sewer systems that promoted hygiene and public health on an unprecedented scale.

The engineering behind aqueducts was deceptively simple yet brilliantly effective. Water flowed entirely by gravity, requiring engineers to calculate precise gradients along routes that sometimes extended hundreds of kilometers. The average gradient was roughly 1 meter per 4,800 meters—a seemingly small slope that nonetheless moved water efficiently over vast distances. Where valleys interrupted the path, the Romans constructed arched bridges—known as arcades—to maintain continuous downward flow. Underground sections prevented contamination and evaporation.

While lead pipes were used in some portions of the distribution system, the main channels were typically made of stone, brick, and concrete lined with a hydraulic plaster that proved remarkably durable. Archaeological evidence shows that some sections of Roman aqueducts remained in use well into the medieval period, demonstrating the extraordinary quality of Roman construction.

The decline of the Roman Empire brought a gradual deterioration of these water systems. As the central authority that maintained them weakened, aqueducts fell into disrepair, forcing populations to rely on local wells and rivers. It was not until the Renaissance that European cities began to recover comparable standards of water supply—a testament to the lasting impact of Roman engineering.`,
      questions: [
        { q: 'What is the main purpose of this passage?', options: ['To compare ancient and modern water systems', 'To describe the importance and engineering of Roman aqueducts', 'To explain why the Roman Empire declined', 'To argue that aqueducts were overrated'], correct: 1, explanation: 'The passage primarily describes what aqueducts were, how they were built, and their historical significance.' },
        { q: 'When was the first Roman aqueduct built?', options: ['Around 100 BCE', 'During the Renaissance', 'Around 312 BCE', 'In the medieval period'], correct: 2, explanation: '"Construction of Roman aqueducts began around 312 BCE with the Aqua Appia."' },
        { q: 'The word "unprecedented" in paragraph 2 most likely means:', options: ['Very expensive', 'Technically advanced', 'Never done before on such a scale', 'Widely criticized'], correct: 2, explanation: '"Unprecedented" means never done before — used to describe the scale of Roman public health infrastructure.' },
        { q: 'What engineering principle made aqueducts function without pumps?', options: ['Wind power', 'Gravity flowing along calculated gradients', 'Horse-powered mechanical systems', 'Underground heat pressure'], correct: 1, explanation: '"Water flowed entirely by gravity, requiring engineers to calculate precise gradients."' },
        { q: 'What was the average gradient of Roman aqueduct channels?', options: ['1 meter per 100 meters', '1 meter per 4,800 meters', '10 meters per kilometer', '5 meters per 1,000 meters'], correct: 1, explanation: '"The average gradient was roughly 1 meter per 4,800 meters."' },
        { q: 'What is described as an "arcade" in this passage?', options: ['A shopping area in Rome', 'An underground water storage facility', 'An arched bridge to maintain water flow across valleys', 'A type of hydraulic plaster'], correct: 2, explanation: 'Arcades are the arched bridges built "where valleys interrupted the path" to maintain continuous flow.' },
        { q: 'What does the passage say about aqueduct construction materials?', options: ['Made entirely of lead pipes', 'Main channels used stone, brick, and concrete with hydraulic plaster', 'Wood reinforced with metal', 'Materials are unknown'], correct: 1, explanation: '"The main channels were typically made of stone, brick, and concrete lined with a hydraulic plaster."' },
        { q: 'Which best describes conditions after Rome\'s decline?', options: ['Aqueducts were rebuilt immediately', 'They were preserved as museums', 'They gradually deteriorated due to lack of maintenance', 'They were destroyed by armies'], correct: 2, explanation: '"As the central authority that maintained them weakened, aqueducts fell into disrepair."' },
        { q: 'What can be inferred about water supply between Rome\'s fall and the Renaissance?', options: ['It was superior to Roman standards', 'Cities had no need for infrastructure', 'It was significantly worse than during the Roman period', 'It relied on aqueducts from other regions'], correct: 2, explanation: 'The passage implies it took until the Renaissance to "recover comparable standards of water supply," suggesting the interim period was inferior.' },
        { q: 'The phrase "deceptively simple yet brilliantly effective" suggests:', options: ['The engineering appeared basic but was actually highly sophisticated', 'Roman engineers were poorly trained', 'The aqueducts often failed despite looking impressive', 'The technology was copied'], correct: 0, explanation: '"Deceptively simple" means it looked simple but wasn\'t — "brilliantly effective" means it worked extremely well, implying hidden sophistication.' }
      ]
    },
    {
      version: 3,
      title: 'Memory and Learning',
      passage: `Modern neuroscience has fundamentally transformed our understanding of how human memory works. Far from being a static repository of information—like a filing cabinet or a hard drive—memory is a dynamic, reconstructive process that actively changes each time we access it. This discovery has profound implications for education, law, and our understanding of personal identity.

Scientists now distinguish between several types of memory. Declarative memory, which includes episodic memory (personal experiences) and semantic memory (general facts and knowledge), is stored primarily in the hippocampus, a seahorse-shaped structure deep in the brain. Procedural memory—the kind that allows us to ride a bicycle or play a musical instrument without consciously thinking about each movement—relies on different brain regions, including the basal ganglia and cerebellum. This explains why patients with hippocampal damage often cannot form new factual memories but can still learn physical skills.

The process by which memories become permanent is called consolidation. When we learn something new, neurons in the brain form new connections called synapses. Initially fragile, these connections must be strengthened through a process that takes hours or even days. Sleep plays a crucial role in consolidation—research shows that students who sleep after studying retain information significantly better than those who remain awake. During sleep, the brain replays the day's experiences, transferring information from the hippocampus to the neocortex for long-term storage.

One of the most surprising findings in memory research is that memories are not fixed recordings. Each time we remember something, the brain reconstructs the memory, making it susceptible to modification. New information, emotional states, and even subtle suggestions can alter remembered events, sometimes dramatically. This phenomenon—called the misinformation effect—has important implications for eyewitness testimony in legal cases, where witnesses who seem confident may nonetheless be recalling events inaccurately.

Educators have leveraged this understanding to develop more effective teaching methods. Techniques such as spaced repetition (reviewing material at increasing intervals) and the testing effect (recalling information from memory rather than re-reading it) have been shown to dramatically improve long-term retention, even when students find these methods more effortful than passive review.`,
      questions: [
        { q: 'What is the main argument of this passage?', options: ['Memory is like a computer', 'Sleep is the most important factor in learning', 'Memory is a dynamic, reconstructive process with important implications', 'All memory types are stored in the hippocampus'], correct: 2, explanation: 'The passage argues memory is dynamic and reconstructive (paragraph 1) and explores multiple implications across law, education, and neuroscience.' },
        { q: 'What is the role of the hippocampus according to the passage?', options: ['Controlling physical movement', 'Storing declarative (factual and personal) memories', 'Processing sleep', 'Managing the misinformation effect'], correct: 1, explanation: '"Declarative memory...is stored primarily in the hippocampus."' },
        { q: 'The word "repository" in paragraph 1 most closely means:', options: ['Research experiment', 'Storage place', 'Learning process', 'Brain structure'], correct: 1, explanation: 'A "repository" is a place where things are stored — contrasted with the dynamic reality of memory.' },
        { q: 'What does the passage say about patients with hippocampal damage?', options: ['They lose all memories permanently', 'They can still learn physical skills but struggle with factual memories', 'They cannot sleep properly', 'They cannot recognize familiar faces'], correct: 1, explanation: '"Patients with hippocampal damage often cannot form new factual memories but can still learn physical skills."' },
        { q: 'According to the passage, what happens to memories during sleep?', options: ['They are permanently deleted', 'They are replayed and transferred to the neocortex for long-term storage', 'They merge with procedural memories', 'They become more susceptible to change'], correct: 1, explanation: '"During sleep, the brain replays the day\'s experiences, transferring information from the hippocampus to the neocortex for long-term storage."' },
        { q: 'What is the "misinformation effect"?', options: ['The tendency to remember false information as true after suggestions', 'The process of memory consolidation during sleep', 'A teaching technique', 'The difference between episodic and semantic memory'], correct: 0, explanation: 'The misinformation effect occurs when "new information, emotional states, and even subtle suggestions can alter remembered events."' },
        { q: 'Why does the author mention eyewitness testimony?', options: ['To argue courts should not use witnesses', 'To illustrate a practical implication of the misinformation effect', 'To compare legal standards across countries', 'To explain how the justice system works'], correct: 1, explanation: 'Eyewitness testimony is a real-world example of how the misinformation effect can cause problems in legal settings.' },
        { q: 'What is "spaced repetition"?', options: ['Reviewing material at increasing time intervals', 'Recalling information from memory', 'Reading the same material repeatedly', 'A physical exercise technique'], correct: 0, explanation: '"Spaced repetition (reviewing material at increasing intervals)" is explicitly defined in paragraph 5.' },
        { q: 'The word "susceptible" in paragraph 4 most closely means:', options: ['Resistant to change', 'Easily influenced or affected', 'Permanently fixed', 'Clearly understood'], correct: 1, explanation: '"Susceptible" means likely to be affected — memories can be changed each time they are accessed.' },
        { q: 'What does the passage say about the testing effect vs. passive review?', options: ['Both are equally effective', 'Passive review is more effective', 'The testing effect requires more effort but leads to better long-term retention', 'The testing effect only works for physical skills'], correct: 2, explanation: '"These methods dramatically improve long-term retention, even when students find these methods more effortful than passive review."' }
      ]
    }
  ],

  // ── GRAMMAR ──────────────────────────────────────────────
  grammar: [
    {
      version: 1,
      questions: [
        { q: 'She _____ to the library every day when she was a student.', options: ['goes', 'go', 'went', 'has gone'], correct: 2, explanation: '"When she was a student" indicates a past time period → simple past "went."' },
        { q: 'If I _____ more time, I would study harder.', options: ['have', 'had', 'has', 'would have'], correct: 1, explanation: 'Second conditional: "if + past simple" + "would + infinitive" for hypothetical present situations.' },
        { q: 'The report _____ by the manager before noon.', options: ['submitted', 'was submitted', 'has submitted', 'submitting'], correct: 1, explanation: 'Passive past simple: "was + past participle" shows the action was done to the subject.' },
        { q: 'Neither the students nor the teacher _____ prepared for the exam.', options: ['were', 'are', 'was', 'have been'], correct: 2, explanation: 'With "neither...nor," the verb agrees with the nearest subject. "Teacher" is singular → "was."' },
        { q: 'She _____ for three hours when the power went out.', options: ['studied', 'was studying', 'had been studying', 'studies'], correct: 2, explanation: '"Had been studying" shows an action ongoing for a period before another past event.' },
        { q: 'The scientist _____ discovered the cure received international recognition.', options: ['who', 'which', 'whom', 'what'], correct: 0, explanation: '"Who" is the relative pronoun for people in subject position.' },
        { q: 'He insisted that she _____ the project immediately.', options: ['starts', 'started', 'start', 'would start'], correct: 2, explanation: 'After "insist that," use the subjunctive (base form of verb).' },
        { q: '_____ the bad weather, the game was not cancelled.', options: ['Because of', 'Despite', 'Although', 'However'], correct: 1, explanation: '"Despite" is a preposition followed by a noun phrase. "Although/However" need a full clause.' },
        { q: 'By the time she arrives, we _____ finished dinner.', options: ['will', 'will have', 'would', 'had'], correct: 1, explanation: '"By the time" + present = future perfect ("will have + past participle").' },
        { q: 'It was _____ difficult exam that many students failed.', options: ['so', 'such', 'such a', 'so a'], correct: 2, explanation: '"Such a" + adjective + singular countable noun. "So" is used before adjectives alone.' },
        { q: 'The children _____ play outside since it started raining.', options: ["can't", "haven't been able to", "aren't able", "couldn't"], correct: 1, explanation: '"Since it started raining" shows ongoing inability from past to present → present perfect.' },
        { q: 'We discussed the problem for hours, _____ we couldn\'t find a solution.', options: ['but', 'so', 'yet', 'however'], correct: 0, explanation: '"But" connects two clauses showing contrast within a sentence.' },
        { q: 'The new policy requires that all employees _____ their badges.', options: ['wear', 'wears', 'wore', 'wearing'], correct: 0, explanation: 'After "requires that," use the base form (subjunctive) regardless of subject.' },
        { q: '_____ arriving at the airport, she realized she had forgotten her passport.', options: ['While', 'On', 'During', 'When'], correct: 1, explanation: '"On + gerund" means "at the moment of arriving."' },
        { q: 'The exhibition, _____ opened last week, has attracted thousands of visitors.', options: ['that', 'who', 'which', 'where'], correct: 2, explanation: 'Non-defining relative clauses (with commas) use "which," not "that."' },
        { q: 'I would rather you _____ me the truth from the beginning.', options: ['tell', 'told', 'had told', 'would tell'], correct: 2, explanation: '"Would rather + subject + past perfect" expresses regret about a past action.' },
        { q: 'The amount of data collected _____ increasing every year.', options: ['are', 'is', 'were', 'have been'], correct: 1, explanation: '"Amount" is singular → "is." Even though followed by "of data."' },
        { q: 'She is the most talented artist _____ I have ever met.', options: ['which', 'whom', 'that', 'who'], correct: 2, explanation: 'After superlatives, "that" is preferred over "who" or "which."' },
        { q: 'The professor asked the students _____ their phones during class.', options: ['not use', 'not to use', 'to not use', "don't use"], correct: 1, explanation: '"Ask + object" uses "not + to infinitive" for negative commands in reported speech.' },
        { q: 'If only I _____ more attention in class!', options: ['pay', 'paid', 'had paid', 'would pay'], correct: 2, explanation: '"If only + past perfect" expresses regret about a past action that cannot be changed.' }
      ]
    },
    {
      version: 2,
      questions: [
        { q: 'The news _____ very shocking to everyone at the meeting.', options: ['were', 'was', 'are', 'have been'], correct: 1, explanation: '"News" is uncountable and always takes a singular verb.' },
        { q: 'She _____ in Paris for five years before she moved to London.', options: ['lived', 'has lived', 'had lived', 'was living'], correct: 2, explanation: '"Had lived" shows she lived there before another past event (moving to London).' },
        { q: 'The manager suggested _____ a meeting to discuss the issue.', options: ['to hold', 'holding', 'hold', 'that hold'], correct: 1, explanation: '"Suggest" is followed by a gerund (verb + -ing).' },
        { q: '_____ I known about the problem earlier, I could have fixed it.', options: ['If', 'Should', 'Had', 'Were'], correct: 2, explanation: '"Had I known" is an inverted form of "If I had known" — formal third conditional.' },
        { q: 'The book, _____ she spent three years writing, became a bestseller.', options: ['that', 'who', 'which', 'what'], correct: 2, explanation: 'Non-defining relative clauses (with commas) use "which," not "that."' },
        { q: 'She spoke _____ that no one could hear her.', options: ['so quietly', 'such quietly', 'so quiet', 'such quiet'], correct: 0, explanation: '"So + adverb + that" expresses cause and result. "Quietly" is an adverb.' },
        { q: 'The government has announced that taxes _____ next year.', options: ['will increase', 'would increase', 'increased', 'have increased'], correct: 0, explanation: '"Has announced" (present perfect) means the statement still stands → future tense is appropriate.' },
        { q: '_____ living near the beach, she rarely goes swimming.', options: ['Despite', 'Even though', 'Although', 'However'], correct: 0, explanation: '"Despite" + gerund phrase (not a clause) for contrast.' },
        { q: 'The research team, along with their supervisor, _____ presenting at the conference.', options: ['are', 'were', 'is', 'have been'], correct: 2, explanation: '"Along with" is a prepositional phrase and does not change the subject. "Team" is singular → "is."' },
        { q: 'I wish I _____ a better decision at that time.', options: ['made', 'have made', 'had made', 'would make'], correct: 2, explanation: '"Wish + past perfect" expresses regret about a past situation.' },
        { q: 'The more you practice, _____ you become.', options: ['the better', 'better', 'the more good', 'more better'], correct: 0, explanation: '"The more...the better" is a standard comparative correlative structure.' },
        { q: 'She _____ have finished the report by now; she started it yesterday.', options: ['should', 'must', 'might', 'would'], correct: 1, explanation: '"Must have + past participle" expresses strong logical deduction about a past event.' },
        { q: 'The new law, _____ passed last month, affects all businesses.', options: ['that was', 'which was', 'it was', 'was'], correct: 1, explanation: 'Non-defining relative clause (with commas) uses "which was."' },
        { q: 'Neither of the candidates _____ satisfied the voters.', options: ['have', 'has', 'had', 'were'], correct: 1, explanation: '"Neither of + plural noun" takes a singular verb "has."' },
        { q: 'The committee recommended _____ the budget for research.', options: ['to increase', 'increasing', 'increase', 'that it increases'], correct: 1, explanation: '"Recommend" is followed by a gerund.' },
        { q: '_____ the traffic, she managed to arrive on time.', options: ['In spite', 'Despite', 'Although', 'Even'], correct: 1, explanation: '"Despite" is used before a noun phrase. "In spite" requires "of."' },
        { q: 'The students were told _____ their essays by Friday.', options: ['submit', 'to submit', 'submitting', 'submitted'], correct: 1, explanation: '"Tell + object" is followed by a to-infinitive.' },
        { q: 'He is _____ tired that he fell asleep during the meeting.', options: ['such', 'so', 'very', 'too'], correct: 1, explanation: '"So + adjective + that" shows degree and result.' },
        { q: 'By the end of the year, the company _____ 1,000 employees.', options: ['will hire', 'is hiring', 'will have hired', 'has hired'], correct: 2, explanation: '"By the end of the year" signals future perfect for an action completed by that time.' },
        { q: 'The painting _____ to be from the 17th century.', options: ['is believed', 'believes', 'is believing', 'was believe'], correct: 0, explanation: '"Is believed to be" is a standard passive impersonal construction.' }
      ]
    },
    {
      version: 3,
      questions: [
        { q: 'She _____ at the university since 2018.', options: ['teaches', 'has been teaching', 'was teaching', 'had taught'], correct: 1, explanation: '"Since 2018" with an ongoing action → present perfect continuous.' },
        { q: 'The museum _____ over 2 million visitors last year.', options: ['attracted', 'has attracted', 'attracts', 'had attracted'], correct: 0, explanation: '"Last year" specifies a completed past time → simple past.' },
        { q: "It's essential that every student _____ the safety guidelines.", options: ['follows', 'follow', 'followed', 'is following'], correct: 1, explanation: 'After "essential that," use the subjunctive (base form).' },
        { q: 'Had the weather been better, we _____ a picnic.', options: ['would have', 'would have had', 'had had', 'would had'], correct: 1, explanation: 'Third conditional result clause: "would have + past participle."' },
        { q: 'The laptop I bought last week has already stopped _____.', options: ['to work', 'working', 'work', 'worked'], correct: 1, explanation: '"Stop + gerund" means to cease doing something.' },
        { q: 'The documentary, _____ I watched twice, was incredibly informative.', options: ['who', 'that', 'which', 'what'], correct: 2, explanation: 'Non-defining relative clause (with commas) uses "which."' },
        { q: '_____ many attempts, they finally succeeded.', options: ['After', 'Despite', 'Although', 'In spite that'], correct: 1, explanation: '"Despite many attempts" = although they tried many times. "Despite" + noun/gerund.' },
        { q: 'She has been studying English _____ she was ten years old.', options: ['for', 'during', 'since', 'from'], correct: 2, explanation: '"Since" + specific point in time (she was ten) indicates the starting point.' },
        { q: 'The experiment was more successful _____ expected.', options: ['as', 'like', 'than', 'that'], correct: 2, explanation: '"More...than" is the standard comparative structure.' },
        { q: 'The results of the study _____ published in a scientific journal.', options: ['was', 'have been', 'has been', 'is'], correct: 1, explanation: '"Results" is plural → "have been" (present perfect passive).' },
        { q: 'She finished all her work quickly _____ she could leave early.', options: ['in order', 'so that', 'because', 'therefore'], correct: 1, explanation: '"So that" expresses purpose — she finished quickly to leave early.' },
        { q: '_____ he runs 10 kilometers a day, he never seems tired.', options: ['Since', 'Although', 'Because', 'During'], correct: 1, explanation: '"Although" shows contrast between running a lot and not being tired.' },
        { q: 'The teacher asked the students _____ talking.', options: ['stop', 'to stop', 'stopping', 'stopped'], correct: 1, explanation: '"Ask + object" requires a to-infinitive.' },
        { q: 'He _____ work late last night; he looks exhausted.', options: ['must', 'must have had to', 'must have been working', 'should'], correct: 2, explanation: '"Must have been + -ing" expresses strong deduction about a past ongoing action.' },
        { q: 'The number of students enrolled _____ increased significantly.', options: ['have', 'has', 'were', 'are'], correct: 1, explanation: '"The number of" takes a singular verb "has," unlike "a number of" which takes plural.' },
        { q: 'I regret _____ that decision so quickly.', options: ['to make', 'make', 'making', 'made'], correct: 2, explanation: '"Regret + gerund" refers to regretting a past action.' },
        { q: 'No sooner _____ the door than the phone rang.', options: ['she had opened', 'had she opened', 'she opened', 'did she open'], correct: 1, explanation: '"No sooner + inverted past perfect + than" — subject and auxiliary are inverted.' },
        { q: 'The building is _____ old that it needs complete renovation.', options: ['such', 'very', 'so', 'too'], correct: 2, explanation: '"So + adjective + that" shows degree and result.' },
        { q: 'The presentation _____ for 30 minutes when the projector broke down.', options: ['was going', 'went', 'had been going', 'has been going'], correct: 2, explanation: 'Past perfect continuous shows an ongoing action interrupted by another past event.' },
        { q: 'She is not _____ to vote in the election.', options: ['enough old', 'old enough', 'so old', 'too old'], correct: 1, explanation: '"Enough" comes AFTER adjectives/adverbs: "old enough to vote."' }
      ]
    }
  ],

  // ── LISTENING ─────────────────────────────────────────────
  listening: [
    {
      version: 1,
      title: 'Campus Conversation & Biology Lecture',
      tracks: [
        { label: 'Conversation 1 (Practice 01)', file: audioUrl(AUDIO_BASE_OFFICIAL, 'Practice 01.mp3') },
        { label: 'Lecture 1 (Practice 02)', file: audioUrl(AUDIO_BASE_OFFICIAL, 'Practice 02.mp3') }
      ],
      instructions: 'Listen to the audio tracks and answer the following questions. These are typical TOEFL Listening question types. Base your answers on what you hear.',
      questions: [
        { q: 'What is the main purpose of the conversation?', options: ['To discuss an upcoming assignment', 'To request a change in class schedule', 'To seek advice about a problem with coursework', 'To ask for an extension on a deadline'], correct: 2, explanation: 'Campus conversations in TOEFL typically involve students seeking help with academic issues. Listen for the student\'s main concern.' },
        { q: 'What does the professor imply about the student\'s situation?', options: ['The student should drop the course', 'The student has several options available', 'The situation cannot be resolved', 'The student should speak to an administrator'], correct: 1, explanation: 'Professors in TOEFL listening passages typically offer guidance and alternatives.' },
        { q: 'What is the lecture mainly about?', options: ['The history of scientific classification', 'A specific biological process or organism', 'The development of modern laboratory equipment', 'Environmental challenges to ecosystems'], correct: 1, explanation: 'TOEFL Biology lectures typically focus on specific processes, organisms, or phenomena.' },
        { q: 'According to the lecture, what is one characteristic of the subject discussed?', options: ['It is found only in tropical regions', 'It has adapted to multiple environments', 'It was discovered less than 100 years ago', 'It is currently endangered'], correct: 1, explanation: 'Academic lectures often emphasize adaptability and unique characteristics of the subject.' },
        { q: 'What can be inferred from the lecture about scientific understanding of this topic?', options: ['It is completely understood by researchers', 'There are still areas that require further study', 'Scientists disagree completely about its nature', 'Research has been abandoned'], correct: 1, explanation: 'TOEFL lectures often conclude that understanding is ongoing — there are still open questions.' },
        { q: 'What does the professor suggest students do after the lecture?', options: ['Review the textbook chapter on this topic', 'Conduct their own experiments', 'Write a summary of the key points', 'Discuss the topic in small groups'], correct: 0, explanation: 'Professors typically direct students to supplementary reading materials after a lecture.' }
      ]
    },
    {
      version: 2,
      title: 'Office Hours & History Lecture',
      tracks: [
        { label: 'Conversation 2 (Practice 03)', file: audioUrl(AUDIO_BASE_OFFICIAL, 'Practice 03.mp3') },
        { label: 'Lecture 2 (Practice 04)', file: audioUrl(AUDIO_BASE_OFFICIAL, 'Practice 04.mp3') }
      ],
      instructions: 'Listen to the audio tracks and answer the following questions. These are typical TOEFL Listening question types.',
      questions: [
        { q: 'Why does the student visit the professor?', options: ['To submit an assignment', 'To discuss a grade or feedback', 'To ask about graduate school applications', 'To schedule a tutoring session'], correct: 1, explanation: 'Office hour visits in TOEFL often involve discussing academic performance or assignments.' },
        { q: 'What does the professor recommend the student do?', options: ['Repeat the course', 'Revise and resubmit the work', 'Speak to the department head', 'Work with a study group'], correct: 1, explanation: 'Professors frequently suggest revision as a path to improvement in TOEFL listening passages.' },
        { q: 'What is the main topic of the history lecture?', options: ['The causes of a major historical conflict', 'The political structure of an ancient civilization', 'The economic impact of a historical event', 'The cultural practices of a specific society'], correct: 0, explanation: 'History lectures in TOEFL typically analyze causes and consequences of historical events.' },
        { q: 'According to the professor, what factor was most significant in the historical event discussed?', options: ['Technological developments', 'Economic pressures', 'Political leadership', 'Geographical advantages'], correct: 1, explanation: 'Economic factors are frequently emphasized in history lectures as primary drivers of historical change.' },
        { q: 'What does the professor say about modern interpretations of this historical period?', options: ['They are identical to older interpretations', 'They have changed significantly due to new evidence', 'They are considered irrelevant by historians', 'They focus only on military aspects'], correct: 1, explanation: 'Academic lectures often discuss how historical understanding evolves with new research and evidence.' },
        { q: 'What analogy does the professor use to explain a concept in the lecture?', options: ['A scientific experiment', 'A modern business situation', 'A natural phenomenon', 'A sports competition'], correct: 1, explanation: 'TOEFL professors frequently use contemporary business or social analogies to make historical concepts relatable.' }
      ]
    },
    {
      version: 3,
      title: 'Library Conversation & Psychology Lecture',
      tracks: [
        { label: 'Conversation 3 (Practice 05)', file: audioUrl(AUDIO_BASE_OFFICIAL, 'Practice 05.mp3') },
        { label: 'Lecture 3 (Practice 06)', file: audioUrl(AUDIO_BASE_OFFICIAL, 'Practice 06.mp3') }
      ],
      instructions: 'Listen to the audio tracks and answer the following questions. These are typical TOEFL Listening question types.',
      questions: [
        { q: 'What service is the student trying to access at the library?', options: ['Interlibrary loan', 'Digital database access', 'Study room reservation', 'Printing services'], correct: 0, explanation: 'Library conversations in TOEFL often involve students navigating academic resources.' },
        { q: 'What problem does the student encounter?', options: ['The resource is not available at this library', 'The student lacks proper identification', 'The system is currently unavailable', 'The student does not know how to use the service'], correct: 0, explanation: 'Campus service conversations typically involve navigating limitations and finding solutions.' },
        { q: 'What is the psychology lecture primarily about?', options: ['How the brain processes language', 'A specific theory of human behavior or development', 'The history of psychological research methods', 'Current treatments for mental disorders'], correct: 1, explanation: 'Psychology lectures in TOEFL typically focus on behavioral theories and developmental concepts.' },
        { q: 'According to the professor, what is a common misunderstanding about the psychological concept discussed?', options: ['People think it only applies to children', 'People believe it has no scientific basis', 'People assume it applies equally to all cultures', 'People confuse it with a similar concept'], correct: 3, explanation: 'Lectures frequently address common misconceptions to deepen student understanding.' },
        { q: 'What experimental evidence does the professor cite to support the main argument?', options: ['Observations from animal studies', 'Results from long-term human studies', 'Data from questionnaire surveys', 'Evidence from brain imaging technology'], correct: 1, explanation: 'TOEFL psychology lectures often reference longitudinal human studies as primary evidence.' },
        { q: 'What is the professor\'s attitude toward the debate mentioned in the lecture?', options: ['Completely dismissive of one side', 'Strongly supportive of the traditional view', 'Balanced, presenting multiple valid perspectives', 'Uncertain and confused'], correct: 2, explanation: 'Academic lectures typically present balanced perspectives on ongoing debates in the field.' }
      ]
    }
  ],

  // ── WRITING ──────────────────────────────────────────────
  writing: [
    {
      version: 1,
      task1: {
        type: 'Integrated',
        title: 'Reading + Writing Task',
        passage: `Some researchers argue that remote work (working from home) has significant advantages for both employees and employers. Productivity often increases because workers avoid time-consuming commutes and can structure their day around their personal peak performance hours. Additionally, companies can reduce overhead costs by maintaining smaller physical offices, and they gain access to a global talent pool unrestricted by geography. Several major studies conducted between 2020 and 2023 suggest that remote workers report higher job satisfaction and lower stress levels compared to office workers.`,
        prompt: 'Summarize the main points from the reading passage. Then explain how the ideas support or challenge the concept that remote work benefits modern businesses. Write 150–225 words.',
        rubric: [
          { criterion: 'Task Completion', description: 'Did you address all parts of the prompt and reference the reading?' },
          { criterion: 'Coherence & Organization', description: 'Is your response clearly organized with an introduction, body, and conclusion?' },
          { criterion: 'Grammar & Vocabulary', description: 'Do you use a variety of structures and B1+ vocabulary correctly?' },
          { criterion: 'Word Count', description: 'Did you write approximately 150–225 words?' }
        ]
      },
      task2: {
        type: 'Independent',
        prompt: 'Some people believe that technology has made modern life more complicated rather than simpler. Do you agree or disagree? Use specific reasons and examples to support your opinion. Write at least 300 words.',
        rubric: [
          { criterion: 'Thesis & Argument', description: 'Do you clearly state your position and support it with relevant arguments?' },
          { criterion: 'Development of Ideas', description: 'Are your ideas developed with specific examples and explanations?' },
          { criterion: 'Coherence & Organization', description: 'Is the essay logically organized with clear paragraphs and transitions?' },
          { criterion: 'Grammar & Vocabulary', description: 'Do you use complex structures and varied vocabulary?' },
          { criterion: 'Word Count', description: 'Did you write at least 300 words?' }
        ]
      }
    },
    {
      version: 2,
      task1: {
        type: 'Integrated',
        title: 'Reading + Writing Task',
        passage: `Urban green spaces—parks, gardens, and tree-lined streets—provide numerous benefits for city residents. Research has consistently shown that access to nature within urban environments reduces stress, lowers rates of anxiety and depression, and improves overall mental health. Physically, green spaces encourage outdoor activity, which contributes to lower rates of obesity and cardiovascular disease. Environmentally, urban vegetation helps manage air quality, reduces the urban heat island effect, and mitigates flooding by absorbing rainfall. Cities that have invested in green infrastructure report improved public health outcomes and higher property values in surrounding areas.`,
        prompt: 'Summarize the benefits of urban green spaces described in the reading. Then discuss whether you think city governments should prioritize investment in green spaces. Write 150–225 words.',
        rubric: [
          { criterion: 'Task Completion', description: 'Did you address both the summary and your opinion?' },
          { criterion: 'Coherence & Organization', description: 'Is your response clearly organized?' },
          { criterion: 'Grammar & Vocabulary', description: 'Do you use a variety of structures and appropriate vocabulary?' },
          { criterion: 'Word Count', description: 'Did you write approximately 150–225 words?' }
        ]
      },
      task2: {
        type: 'Independent',
        prompt: 'Many universities now offer online courses as an alternative to traditional classroom learning. Do you think online education is as effective as face-to-face learning? Give reasons and examples to support your view. Write at least 300 words.',
        rubric: [
          { criterion: 'Thesis & Argument', description: 'Do you clearly state your position and defend it?' },
          { criterion: 'Development of Ideas', description: 'Are your points supported with specific examples?' },
          { criterion: 'Coherence & Organization', description: 'Is the essay well-structured with clear paragraphs?' },
          { criterion: 'Grammar & Vocabulary', description: 'Do you demonstrate grammatical range and lexical variety?' },
          { criterion: 'Word Count', description: 'Did you write at least 300 words?' }
        ]
      }
    },
    {
      version: 3,
      task1: {
        type: 'Integrated',
        title: 'Reading + Writing Task',
        passage: `The widespread adoption of social media has fundamentally changed how people communicate and access information. Proponents argue that social platforms democratize information access, enable rapid communication across distances, and provide communities for marginalized groups. Critics, however, point to concerns about misinformation spread, declining attention spans, and the negative psychological effects of constant comparison with others' curated online personas. Studies of teenagers show a correlation between heavy social media use and increased rates of anxiety, though researchers debate whether social media causes these issues or simply reflects pre-existing trends.`,
        prompt: 'Summarize the arguments presented in the reading about social media. Then give your own perspective on whether the benefits of social media outweigh the drawbacks. Write 150–225 words.',
        rubric: [
          { criterion: 'Task Completion', description: 'Did you summarize the passage and add your perspective?' },
          { criterion: 'Coherence & Organization', description: 'Is your response clearly organized?' },
          { criterion: 'Grammar & Vocabulary', description: 'Do you use a variety of structures and vocabulary?' },
          { criterion: 'Word Count', description: 'Did you write approximately 150–225 words?' }
        ]
      },
      task2: {
        type: 'Independent',
        prompt: 'Some people think that governments should invest more in public transportation rather than building new roads. Others believe that expanding road networks is more important for economic development. Discuss both views and give your own opinion. Write at least 300 words.',
        rubric: [
          { criterion: 'Thesis & Argument', description: 'Do you address both views and state your position clearly?' },
          { criterion: 'Development of Ideas', description: 'Are both sides discussed with supporting details?' },
          { criterion: 'Coherence & Organization', description: 'Is the essay logically structured?' },
          { criterion: 'Grammar & Vocabulary', description: 'Do you use advanced grammar and vocabulary appropriately?' },
          { criterion: 'Word Count', description: 'Did you write at least 300 words?' }
        ]
      }
    }
  ]
};

// ============================================================
// APTIS DATA
// ============================================================
const APTIS = {

  // ── GRAMMAR / VOCABULARY ──────────────────────────────────
  grammar: [
    {
      version: 1,
      grammarQuestions: [
        { q: 'She _____ to school when it started raining.', options: ['walks', 'was walking', 'had walked', 'will walk'], correct: 1, explanation: 'Past continuous "was walking" describes an action in progress when another event interrupted it.' },
        { q: 'They _____ their new house for a year by next March.', options: ['will own', 'own', 'will have owned', 'have owned'], correct: 2, explanation: '"By next March" signals future perfect tense.' },
        { q: 'The parcel _____ at the post office yesterday.', options: ['delivered', 'was delivered', 'has been delivered', 'is delivering'], correct: 1, explanation: 'Simple past passive for a completed past event.' },
        { q: 'I suggested _____ a different approach.', options: ['try', 'to try', 'trying', 'tried'], correct: 2, explanation: '"Suggest" is followed by a gerund.' },
        { q: 'If they _____ the meeting, we would have known about it.', options: ['cancelled', 'had cancelled', 'cancel', 'would cancel'], correct: 1, explanation: 'Third conditional: "if + past perfect" + "would have + past participle."' },
        { q: "He's the kind of person _____ always helps others.", options: ['which', 'what', 'who', 'whom'], correct: 2, explanation: '"Who" refers to people in the subject position of a relative clause.' },
        { q: '_____ the heavy rain, the match continued.', options: ['Although', 'Despite', 'However', 'Because'], correct: 1, explanation: '"Despite" is followed by a noun phrase without a verb.' },
        { q: 'She told me that she _____ the project the following day.', options: ['finished', 'would finish', 'has finished', 'finishes'], correct: 1, explanation: 'In reported speech, future "will finish" becomes "would finish."' },
        { q: 'The more she practiced, _____ she became.', options: ['the more confident', 'more confident', 'most confident', 'the most confident'], correct: 0, explanation: 'Comparative correlative structure: "the more...the more confident."' },
        { q: 'It is important that every member _____ the policy.', options: ['follows', 'follow', 'followed', 'has followed'], correct: 1, explanation: 'Subjunctive after "important that" — base form of verb.' },
        { q: '_____ she works hard, she never gets promoted.', options: ['Despite', 'Because', 'Although', 'Therefore'], correct: 2, explanation: '"Although" + clause shows contrast.' },
        { q: 'The project was completed _____ schedule.', options: ['on', 'in', 'at', 'by'], correct: 0, explanation: '"On schedule" means "at the planned time."' },
        { q: 'She has been waiting _____ two hours.', options: ['since', 'for', 'during', 'from'], correct: 1, explanation: '"For" is used with a period of time. "Since" is used with a specific point.' },
        { q: '_____ leaving for work, she noticed she had forgotten her keys.', options: ['By', 'On', 'While', 'During'], correct: 1, explanation: '"On + gerund" means "at the moment of."' },
        { q: 'Neither John nor his colleagues _____ available for the meeting.', options: ['is', 'are', 'was', 'has been'], correct: 1, explanation: '"Neither...nor" with plural second element ("colleagues") takes a plural verb.' }
      ],
      vocabQuestions: [
        { q: 'The scientist made a remarkable _____ that changed the field forever.', options: ['invention', 'discovery', 'finding', 'breakthrough'], correct: 3, explanation: 'A "breakthrough" is a sudden important development that changes a field significantly.' },
        { q: 'The company had to _____ production due to a shortage of materials.', options: ['reduce', 'lessen', 'shrink', 'minimize'], correct: 0, explanation: '"Reduce production" is the standard collocation.' },
        { q: 'He was completely _____ by the complexity of the problem.', options: ['defeated', 'confused', 'overwhelmed', 'crowded'], correct: 2, explanation: '"Overwhelmed" means completely overpowered by something intense.' },
        { q: 'The new law aims to _____ corruption in public institutions.', options: ['stop', 'combat', 'deny', 'refuse'], correct: 1, explanation: '"Combat corruption" is the standard collocation — to actively fight against it.' },
        { q: 'Her presentation was so _____ that the audience applauded for several minutes.', options: ['interesting', 'engaging', 'capturing', 'magnetic'], correct: 1, explanation: '"Engaging" means attracting and holding attention — ideal for describing a presentation.' },
        { q: 'The old bridge was in such poor _____ that it had to be demolished.', options: ['situation', 'condition', 'circumstance', 'state'], correct: 1, explanation: '"Condition" describes the physical state of an object or structure.' },
        { q: 'She decided to _____ her studies for one year to focus on her business.', options: ['quit', 'abandon', 'postpone', 'neglect'], correct: 2, explanation: '"For one year" implies temporary delay → "postpone."' },
        { q: 'The government introduced several _____ to encourage investment.', options: ['rewards', 'incentives', 'bonuses', 'benefits'], correct: 1, explanation: '"Incentives" motivate action, especially in economic contexts.' },
        { q: 'The article _____ several important issues about climate change.', options: ['rose', 'lifted', 'raised', 'elevated'], correct: 2, explanation: '"Raise an issue" is the correct collocation — to bring something to attention.' },
        { q: 'Despite the challenges, she remained _____ in her efforts to succeed.', options: ['stubborn', 'careless', 'persistent', 'indifferent'], correct: 2, explanation: '"Persistent" means continuing despite obstacles.' }
      ]
    },
    {
      version: 2,
      grammarQuestions: [
        { q: 'We _____ to the cinema last Saturday.', options: ['go', 'went', 'have gone', 'were going'], correct: 1, explanation: '"Last Saturday" is a specific past time → simple past.' },
        { q: 'She _____ the book before the movie came out.', options: ['reads', 'read', 'had read', 'was reading'], correct: 2, explanation: 'Reading happened before another past event → past perfect.' },
        { q: 'The emails _____ automatically every morning.', options: ['is sent', 'are sent', 'was sent', 'have sent'], correct: 1, explanation: '"Emails" (plural) + passive voice = "are sent."' },
        { q: 'The teacher recommended _____ more regularly.', options: ['to study', 'study', 'studying', 'studied'], correct: 2, explanation: '"Recommend" is followed by a gerund.' },
        { q: '_____ you studied harder, you would have passed the exam.', options: ['If', 'Had', 'Unless', 'Were'], correct: 1, explanation: '"Had you studied" is the inverted third conditional form.' },
        { q: 'The book _____ the professor recommended is out of print.', options: ['which', 'who', 'what', 'where'], correct: 0, explanation: '"Which" introduces a restrictive relative clause for things.' },
        { q: '_____ her illness, she attended the conference.', options: ['Because of', 'Despite', 'Although', 'Even if'], correct: 1, explanation: '"Despite + noun" shows contrast.' },
        { q: 'She said she _____ the report the next morning.', options: ['will finish', 'would finish', 'finishes', 'finished'], correct: 1, explanation: 'In reported speech, "will" becomes "would."' },
        { q: 'The faster you drive, _____ dangerous it becomes.', options: ['the more', 'more', 'the most', 'much more'], correct: 0, explanation: 'Comparative correlative: "the faster...the more dangerous."' },
        { q: 'It is vital that he _____ this information secret.', options: ['keeps', 'keep', 'kept', 'is keeping'], correct: 1, explanation: 'Subjunctive after "vital that" — base form "keep."' },
        { q: 'I was tired, _____ I decided to take a nap.', options: ['although', 'despite', 'however', 'so'], correct: 3, explanation: '"So" indicates result/consequence.' },
        { q: 'The conference will take place _____ June 15th.', options: ['in', 'at', 'on', 'by'], correct: 2, explanation: '"On" is used with specific dates.' },
        { q: 'She _____ this company for fifteen years now.', options: ['works', 'is working', 'has worked', 'worked'], correct: 2, explanation: '"For fifteen years now" with ongoing action → present perfect.' },
        { q: '_____ arriving home, he noticed a strange smell.', options: ['For', 'During', 'On', 'While'], correct: 2, explanation: '"On + gerund" = "at the moment of arriving."' },
        { q: 'Both the manager and the team _____ agreed to the new plan.', options: ['has', 'have', 'is', 'was'], correct: 1, explanation: '"Both...and" creates a plural subject → "have."' }
      ],
      vocabQuestions: [
        { q: 'The company decided to _____ its operations to three new countries.', options: ['extend', 'expand', 'increase', 'enlarge'], correct: 1, explanation: '"Expand operations" is the standard business collocation.' },
        { q: 'The evidence was clear, _____ there was still disagreement among experts.', options: ['yet', 'so', 'because', 'since'], correct: 0, explanation: '"Yet" (conjunction) = "however/but" — shows contrast within a sentence.' },
        { q: 'The government needs to _____ immediate action on climate change.', options: ['do', 'make', 'take', 'get'], correct: 2, explanation: '"Take action" is the standard collocation.' },
        { q: 'The project was _____ abandoned due to lack of funding.', options: ['ultimately', 'highly', 'deeply', 'strongly'], correct: 0, explanation: '"Ultimately abandoned" = abandoned in the end after other attempts.' },
        { q: 'She has a great _____ for languages and can speak five fluently.', options: ['ability', 'talent', 'gift', 'skill'], correct: 2, explanation: '"Gift for languages" is a natural collocation suggesting innate ability.' },
        { q: 'The new software will _____ the need for manual data entry.', options: ['remove', 'delete', 'eliminate', 'cancel'], correct: 2, explanation: '"Eliminate the need" is the standard collocation.' },
        { q: 'The report _____ a strong case for investing more in renewable energy.', options: ['argues', 'makes', 'tells', 'proves'], correct: 1, explanation: '"Makes a case" is the standard collocation — to present arguments in favor of something.' },
        { q: 'Despite criticism, the CEO remained _____ in his decision.', options: ['strong', 'confident', 'firm', 'stable'], correct: 2, explanation: '"Firm in a decision" means unwavering and resolute.' },
        { q: 'Scientists are trying to _____ the spread of the new virus.', options: ['contain', 'stop', 'reduce', 'prevent'], correct: 0, explanation: '"Contain the spread" is the specific epidemiological term.' },
        { q: "The athlete's performance was _____ by the injury she had suffered.", options: ['damaged', 'limited', 'affected', 'influenced'], correct: 2, explanation: '"Affected by" = something had an impact on performance.' }
      ]
    },
    {
      version: 3,
      grammarQuestions: [
        { q: 'By the time he arrived, the meeting _____ already.', options: ['had finished', 'has finished', 'finished', 'finishes'], correct: 0, explanation: 'Past perfect for an action completed before another past event.' },
        { q: 'She _____ the same school as me when we were young.', options: ['attends', 'attended', 'has attended', 'had attended'], correct: 1, explanation: '"When we were young" = past time frame → simple past.' },
        { q: 'The results _____ by the end of next week.', options: ['will be announced', 'are announced', 'were announced', 'have been announced'], correct: 0, explanation: 'Future passive: "will be + past participle."' },
        { q: 'He admitted _____ the money from the company.', options: ['to steal', 'stealing', 'steal', 'stolen'], correct: 1, explanation: '"Admit + gerund" for confessing a past action.' },
        { q: 'If she _____ here, she would know what to do.', options: ['is', 'was', 'were', 'had been'], correct: 2, explanation: 'Second conditional uses "were" (subjunctive) for all subjects.' },
        { q: 'The scientist _____ work has changed the field received a major award.', options: ['which', 'that', 'whose', 'whom'], correct: 2, explanation: '"Whose" shows possession — the scientist\'s work.' },
        { q: 'She left early _____ she could catch the last train.', options: ['because', 'so that', 'although', 'despite'], correct: 1, explanation: '"So that" expresses purpose.' },
        { q: 'The children were _____ exhausted after the trip that they fell asleep immediately.', options: ['such', 'so', 'too', 'very'], correct: 1, explanation: '"So + adjective + that" for degree and result.' },
        { q: 'I _____ her three times already but she hasn\'t replied.', options: ['called', 'call', 'have called', 'was calling'], correct: 2, explanation: '"Already" with ongoing relevance → present perfect.' },
        { q: 'She works _____ than anyone else in her team.', options: ['harder', 'hardest', 'more hard', 'the hardest'], correct: 0, explanation: 'Comparative: "harder than" for comparison between two.' },
        { q: '_____ all her experience, she was nervous about the interview.', options: ['Despite', 'Although', 'However', 'Even'], correct: 0, explanation: '"Despite + noun phrase" for contrast.' },
        { q: 'He _____ speak four languages when he was twelve.', options: ['could', 'can', 'was able', 'would'], correct: 0, explanation: '"Could" for past ability.' },
        { q: 'The package _____ tomorrow morning between 9 and 12.', options: ['delivers', 'is delivering', 'will be delivered', 'has been delivered'], correct: 2, explanation: 'Future passive for a scheduled event.' },
        { q: 'She _____ me about the meeting, but I had already heard.', options: ['was going to tell', 'told', 'has told', 'tells'], correct: 0, explanation: '"Was going to" expresses an unfulfilled past intention.' },
        { q: 'The students _____ that assignments must be submitted by Friday.', options: ['were reminded', 'reminded', 'are reminding', 'have reminded'], correct: 0, explanation: 'Passive past simple: the students received a reminder.' }
      ],
      vocabQuestions: [
        { q: 'The new regulation will _____ small businesses disproportionately.', options: ['impact', 'affect', 'damage', 'hit'], correct: 1, explanation: '"Affect" is the neutral, standard verb for having an impact on something.' },
        { q: 'The charity _____ funds for children in need.', options: ['raises', 'lifts', 'grows', 'earns'], correct: 0, explanation: '"Raise funds" is the standard collocation for collecting money for a cause.' },
        { q: 'Her speech was so _____ that the audience was moved to tears.', options: ['emotional', 'affecting', 'moving', 'touching'], correct: 2, explanation: '"Moving" is the most common adjective for content that emotionally affects an audience.' },
        { q: 'The company is under _____ from shareholders to improve results.', options: ['stress', 'pressure', 'force', 'weight'], correct: 1, explanation: '"Under pressure from" is the standard business collocation.' },
        { q: 'The new bridge will _____ the two communities and improve trade.', options: ['connect', 'link', 'join', 'all of the above'], correct: 1, explanation: '"Link" is most natural in infrastructure and metaphorical contexts. All could work but "link" is most formal here.' },
        { q: 'The documentary _____ light on a largely forgotten historical event.', options: ['put', 'cast', 'shed', 'threw'], correct: 2, explanation: '"Shed light on" is the fixed expression meaning to clarify or reveal.' },
        { q: 'The manager needs to _____ a solution to the current crisis.', options: ['find', 'come up with', 'discover', 'reach'], correct: 1, explanation: '"Come up with a solution" is the most natural expression for developing a solution.' },
        { q: 'Regular exercise can _____ the risk of heart disease significantly.', options: ['lower', 'reduce', 'lessen', 'A and B'], correct: 3, explanation: 'Both "lower" and "reduce" are correct collocations with "risk." "Lessen" is also possible but less common.' },
        { q: 'The company _____ a new partnership with a European firm.', options: ['made', 'did', 'formed', 'built'], correct: 2, explanation: '"Form a partnership" or "forge a partnership" are the standard collocations.' },
        { q: 'She took _____ of the opportunity to practice her English.', options: ['use', 'advantage', 'benefit', 'hold'], correct: 1, explanation: '"Take advantage of an opportunity" is the standard collocation.' }
      ]
    }
  ],

  // ── READING ──────────────────────────────────────────────
  reading: [
    {
      version: 1,
      part1: {
        title: 'Part 1 — Matching: Notices and Signs',
        instructions: 'Read these notices (A–E) and match each one to the correct statement (1–5).',
        texts: [
          { id: 'A', text: 'Due to essential maintenance work, the gym facilities will be closed this Saturday from 8am to 2pm. Members with bookings during this time will be automatically refunded.' },
          { id: 'B', text: 'Attention all staff: The weekly team meeting scheduled for Thursday has been moved to Friday at the same time due to a training session conflict.' },
          { id: 'C', text: 'Lost: one set of car keys with a blue keyring, found near the reception desk. Please contact the front office to claim.' },
          { id: 'D', text: 'New menu items available from next Monday. Our chef has prepared a special selection of seasonal dishes. Vegetarian and vegan options included.' },
          { id: 'E', text: 'Reminder: All library books must be returned by the end of the month to avoid late fees. Book renewals are available online or by phone.' }
        ],
        questions: [
          { q: '1. Members will not be charged for their cancelled appointments.', options: ['A', 'B', 'C', 'D', 'E'], correct: 0, explanation: 'Notice A states that members "will be automatically refunded" — meaning they won\'t be charged.' },
          { q: '2. Something that belongs to someone has been found.', options: ['A', 'B', 'C', 'D', 'E'], correct: 2, explanation: 'Notice C describes found car keys — something belonging to someone was found.' },
          { q: '3. The time of a regular event has not changed, only the day.', options: ['A', 'B', 'C', 'D', 'E'], correct: 1, explanation: 'Notice B says the meeting moved to Friday "at the same time" — the time is the same, only the day changed.' },
          { q: '4. People who borrow items may face a financial penalty.', options: ['A', 'B', 'C', 'D', 'E'], correct: 4, explanation: 'Notice E mentions "late fees" for library books not returned on time.' },
          { q: '5. A service will offer new choices starting soon.', options: ['A', 'B', 'C', 'D', 'E'], correct: 3, explanation: 'Notice D introduces new menu items "from next Monday" — new choices available soon.' }
        ]
      },
      part2: {
        title: 'Part 2 — Gap Fill: Environmental Technology',
        instructions: 'Choose the correct word from the box to complete each gap.',
        wordBank: ['reduce', 'renewable', 'efficient', 'stored', 'generated', 'released', 'sustainable'],
        passage: 'Solar power is one of the most [0] energy sources available today. Energy is [1] by solar panels during daylight hours and can be [2] in batteries for later use. This technology helps [3] our dependence on fossil fuels, which [4] harmful gases when burned. Using solar power is a more [5] approach to meeting our energy needs.',
        answers: [
          { blank: 0, correct: 1, explanation: '"Renewable" energy sources are naturally replenished — solar power fits perfectly.' },
          { blank: 1, correct: 4, explanation: 'Energy is "generated" (produced/created) by solar panels.' },
          { blank: 2, correct: 3, explanation: 'Energy can be "stored" (kept for later use) in batteries.' },
          { blank: 3, correct: 0, explanation: '"Reduce" our dependence — to make less.' },
          { blank: 4, correct: 5, explanation: 'Fossil fuels "release" harmful gases when burned.' },
          { blank: 5, correct: 6, explanation: '"Sustainable" means meeting needs without depleting resources for the future.' }
        ]
      },
      part3: {
        title: 'Part 3 — Reading Comprehension',
        passage: `Coffee is one of the world's most popular beverages, consumed by billions of people every day. Originally discovered in Ethiopia around the 9th century, coffee was initially used by monks to stay awake during long prayer sessions. By the 15th century, it had spread across the Arab world, where coffeehouses became important social and intellectual hubs. European traders brought coffee to their continent in the 17th century, and it quickly became fashionable in capital cities from London to Vienna.

Today, the global coffee industry is worth over $100 billion annually. Brazil is the world's largest producer, followed by Vietnam and Colombia. The journey from farm to cup involves multiple stages: harvesting, processing, roasting, and brewing. Each stage significantly affects the final flavor, which is why specialty coffee has become a growing market, with enthusiasts willing to pay premium prices for carefully sourced and prepared beans.

However, the coffee industry faces serious challenges. Climate change threatens the regions where coffee grows best, as the plant requires specific temperature and rainfall conditions. Additionally, price volatility in global commodity markets makes it difficult for farmers—particularly small-scale producers in developing countries—to earn a stable income. Fair trade certification programs aim to address this by guaranteeing minimum prices to farmers, though critics argue that these programs don't always reach the most vulnerable producers.`,
        questions: [
          { q: 'Where was coffee originally discovered?', options: ['Brazil', 'Arabia', 'Ethiopia', 'Vietnam'], correct: 2, explanation: '"Originally discovered in Ethiopia around the 9th century."' },
          { q: 'What were coffeehouses in the Arab world known for?', options: ['Selling luxury goods', 'Being social and intellectual hubs', 'Producing the best coffee', 'Training monks'], correct: 1, explanation: '"Coffeehouses became important social and intellectual hubs" in the Arab world.' },
          { q: 'Which country is currently the world\'s largest coffee producer?', options: ['Colombia', 'Ethiopia', 'Vietnam', 'Brazil'], correct: 3, explanation: '"Brazil is the world\'s largest producer."' },
          { q: 'What does "price volatility" mean in the context of paragraph 3?', options: ['Prices that are always very high', 'Prices that change unpredictably', 'Prices that are set by governments', 'Prices that never change'], correct: 1, explanation: '"Price volatility" refers to unpredictable fluctuations in price — making stable income difficult.' },
          { q: 'What is the purpose of fair trade certification according to the passage?', options: ['To increase coffee prices for consumers', 'To reduce competition among producers', 'To guarantee minimum prices for farmers', 'To improve coffee quality'], correct: 2, explanation: '"Fair trade certification programs aim to address this by guaranteeing minimum prices to farmers."' }
        ]
      }
    },
    {
      version: 2,
      part1: {
        title: 'Part 1 — Matching: Short Descriptions',
        instructions: 'Read these short descriptions (A–E) and match each one to the correct statement (1–5).',
        texts: [
          { id: 'A', text: 'This weekend\'s outdoor music festival has been cancelled due to the weather forecast predicting heavy storms. Ticket holders may request refunds at the point of purchase.' },
          { id: 'B', text: 'We are looking for enthusiastic volunteers to help at the local animal shelter every weekend. No experience necessary — full training will be provided.' },
          { id: 'C', text: 'Notice to all residents: Construction work will begin on the main street next Monday. Expect noise disruption between 7am and 5pm for approximately three weeks.' },
          { id: 'D', text: 'SALE — Up to 50% off all winter clothing. Valid until Sunday. In-store purchases only. Loyalty card holders receive an additional 10% discount.' },
          { id: 'E', text: 'Our community reading group meets every second Tuesday at the public library. New members are always welcome. This month\'s book is "The Midnight Library."' }
        ],
        questions: [
          { q: '1. People who buy something in person can get extra savings.', options: ['A', 'B', 'C', 'D', 'E'], correct: 3, explanation: 'Notice D mentions in-store purchases and loyalty card holders getting additional discounts.' },
          { q: '2. An outdoor event will not go ahead because of weather.', options: ['A', 'B', 'C', 'D', 'E'], correct: 0, explanation: 'Notice A states the festival was "cancelled due to the weather forecast."' },
          { q: '3. People living nearby will be disturbed for several weeks.', options: ['A', 'B', 'C', 'D', 'E'], correct: 2, explanation: 'Notice C warns residents about noise disruption for "approximately three weeks."' },
          { q: '4. People without relevant skills can still apply for a position.', options: ['A', 'B', 'C', 'D', 'E'], correct: 1, explanation: 'Notice B says "No experience necessary — full training will be provided."' },
          { q: '5. A group that shares a hobby welcomes new participants.', options: ['A', 'B', 'C', 'D', 'E'], correct: 4, explanation: 'Notice E says the reading group meets regularly and "new members are always welcome."' }
        ]
      },
      part2: {
        title: 'Part 2 — Gap Fill: Urban Life',
        instructions: 'Choose the correct word from the box to complete each gap.',
        wordBank: ['affordable', 'population', 'congestion', 'infrastructure', 'diverse', 'opportunities', 'challenges'],
        passage: 'Cities around the world continue to grow as more people move to urban areas in search of better [0]. However, rapid growth creates significant [1] for city authorities. As [2] increases, so does traffic [3], which slows down economic activity. To manage this, governments must invest in public [4] such as railways and bus networks. At the same time, housing must remain [5] for people with different income levels. Successful cities are those that become more [6], welcoming people from different backgrounds.',
        answers: [
          { blank: 0, correct: 5, explanation: 'People move to cities "in search of better opportunities" — the primary motivation.' },
          { blank: 1, correct: 6, explanation: 'Rapid growth creates "challenges" for city authorities.' },
          { blank: 2, correct: 1, explanation: 'As "population" increases — the number of people.' },
          { blank: 3, correct: 2, explanation: '"Traffic congestion" — the standard term for traffic jams and buildup.' },
          { blank: 4, correct: 3, explanation: 'Public "infrastructure" includes transport systems like railways.' },
          { blank: 5, correct: 0, explanation: 'Housing must remain "affordable" — not too expensive for ordinary people.' },
          { blank: 6, correct: 4, explanation: '"Diverse" cities welcome people from different backgrounds.' }
        ]
      },
      part3: {
        title: 'Part 3 — Reading Comprehension',
        passage: `Sleep is one of the most essential biological processes, yet it remains poorly understood by many people. The average adult needs between seven and nine hours of sleep per night, though individual requirements vary significantly. During sleep, the body performs critical repair functions: muscle tissue is rebuilt, hormones are regulated, and the immune system is strengthened. The brain, meanwhile, processes the day's events and consolidates memories—a process essential for learning and cognitive function.

Modern lifestyles, however, increasingly interfere with sleep. Artificial light from screens suppresses the production of melatonin, the hormone that signals to the brain that it is time to sleep. The result is that many people go to bed later and sleep fewer hours than their bodies require. Research from the University of Chicago found that sleep-deprived individuals make poorer decisions, show reduced creativity, and experience increased emotional reactivity.

The economic costs of sleep deprivation are also significant. Productivity losses, workplace accidents, and increased healthcare costs add up to hundreds of billions of dollars annually in major economies. Some forward-thinking companies have begun implementing "sleep-friendly" workplace policies—allowing later start times, providing quiet rest areas, and educating employees about sleep hygiene. These measures have been shown to improve worker wellbeing and reduce absenteeism significantly.`,
        questions: [
          { q: 'How many hours of sleep does the average adult need each night?', options: ['5–7 hours', '7–9 hours', '8–10 hours', '6–8 hours'], correct: 1, explanation: '"The average adult needs between seven and nine hours of sleep per night."' },
          { q: 'What does melatonin do in the body?', options: ['Repairs muscle tissue', 'Strengthens the immune system', 'Signals to the brain that it is time to sleep', 'Consolidates memories'], correct: 2, explanation: 'Melatonin is "the hormone that signals to the brain that it is time to sleep."' },
          { q: 'According to the University of Chicago research, what effect does sleep deprivation have?', options: ['Improved focus', 'Better decision-making', 'Increased emotional reactivity', 'Enhanced creativity'], correct: 2, explanation: 'Sleep-deprived individuals "experience increased emotional reactivity" among other negative effects.' },
          { q: 'What does "sleep hygiene" most likely mean in paragraph 3?', options: ['Showering before bed', 'Healthy habits and practices that promote good sleep', 'Keeping the bedroom clean', 'Taking sleep medication'], correct: 1, explanation: '"Sleep hygiene" refers to healthy practices and habits that support quality sleep.' },
          { q: 'What is the main purpose of the third paragraph?', options: ['To discuss the biology of sleep', 'To explain why people sleep less today', 'To describe the economic impact of poor sleep and some solutions', 'To compare different countries\' sleep habits'], correct: 2, explanation: 'Paragraph 3 discusses "economic costs of sleep deprivation" and companies implementing solutions.' }
        ]
      }
    },
    {
      version: 3,
      part1: {
        title: 'Part 1 — Matching: Information Notices',
        instructions: 'Read these notices (A–E) and match each one to the correct statement (1–5).',
        texts: [
          { id: 'A', text: 'The annual staff survey is now open. Your feedback helps us improve working conditions. All responses are confidential. Please complete by the end of this month.' },
          { id: 'B', text: 'Warning: The hiking trail north of the visitor center is temporarily closed due to fallen trees. Please use the alternative route marked on the map.' },
          { id: 'C', text: 'Have you tried our new mobile app? Download it today and get 20% off your first order. Available on iOS and Android.' },
          { id: 'D', text: 'The car park on Level 2 will be closed for repainting next week. Please use Level 1 or Level 3 as alternatives during this period.' },
          { id: 'E', text: 'Photography is not permitted inside the gallery. Visitors are welcome to take photos in the lobby and outdoor areas. Personal items must be left at the cloakroom.' }
        ],
        questions: [
          { q: '1. Visitors are restricted from doing something in a specific area.', options: ['A', 'B', 'C', 'D', 'E'], correct: 4, explanation: 'Notice E restricts photography inside the gallery — visitors cannot do something in a specific area.' },
          { q: '2. A discount is offered to first-time users of a digital service.', options: ['A', 'B', 'C', 'D', 'E'], correct: 2, explanation: 'Notice C offers "20% off your first order" for new app users.' },
          { q: '3. Workers are encouraged to share their opinions anonymously.', options: ['A', 'B', 'C', 'D', 'E'], correct: 0, explanation: 'Notice A is a staff survey where "all responses are confidential" — anonymous sharing of opinions.' },
          { q: '4. A facility is unavailable for a limited time for maintenance.', options: ['A', 'B', 'C', 'D', 'E'], correct: 3, explanation: 'Notice D says the car park will be "closed for repainting next week" — temporary maintenance closure.' },
          { q: '5. A route is blocked and people should take a different path.', options: ['A', 'B', 'C', 'D', 'E'], correct: 1, explanation: 'Notice B says the hiking trail is "temporarily closed" and directs to an "alternative route."' }
        ]
      },
      part2: {
        title: 'Part 2 — Gap Fill: Learning a Language',
        instructions: 'Choose the correct word from the box to complete each gap.',
        wordBank: ['fluent', 'immersion', 'exposure', 'motivation', 'progress', 'consistent', 'native'],
        passage: 'Learning a foreign language is more effective when you have regular [0] to it in real contexts. Many experts recommend [1] programmes, where learners spend time in a country where the target language is spoken. One key factor in successful language learning is [2] — students who have a clear reason for learning tend to make faster [3]. It is also important to be [4] in your study habits; short daily sessions are better than long, irregular ones. With enough practice, anyone can become [5] in a new language, even without learning from a [6] speaker.',
        answers: [
          { blank: 0, correct: 2, explanation: '"Exposure to" a language in real contexts — contact and experience.' },
          { blank: 1, correct: 1, explanation: '"Immersion" programmes involve surrounding yourself with the language.' },
          { blank: 2, correct: 3, explanation: '"Motivation" — having a clear reason for learning.' },
          { blank: 3, correct: 4, explanation: 'Students "make faster progress" — improvement.' },
          { blank: 4, correct: 5, explanation: '"Consistent" study habits — regular and reliable.' },
          { blank: 5, correct: 0, explanation: 'Becoming "fluent" — able to speak naturally and easily.' },
          { blank: 6, correct: 6, explanation: 'Learning from a "native" speaker — someone who grew up speaking the language.' }
        ]
      },
      part3: {
        title: 'Part 3 — Reading Comprehension',
        passage: `Artificial intelligence (AI) is transforming virtually every sector of the global economy. In healthcare, AI systems can now detect certain cancers from medical images with greater accuracy than human doctors in controlled conditions. In finance, algorithms analyze millions of transactions per second to detect fraud. In education, adaptive learning platforms tailor content to individual students' pace and learning style, potentially improving outcomes for diverse learners.

Despite these impressive capabilities, AI also raises profound concerns. The technology has been shown to perpetuate biases present in its training data—for example, facial recognition systems have demonstrated higher error rates for people of certain ethnic backgrounds, raising serious civil rights concerns. The displacement of workers through automation is another major worry; economists estimate that up to 40% of current jobs could be automated in the next two decades.

Policymakers are grappling with how to regulate AI effectively without stifling innovation. The European Union has proposed comprehensive AI legislation that classifies AI applications by risk level and imposes strict requirements on high-risk systems. In contrast, some countries prefer a more laissez-faire approach, arguing that excessive regulation could give competitors an economic advantage. Finding the right balance between innovation and protection remains one of the defining challenges of the 21st century.`,
        questions: [
          { q: 'In which field does AI detect cancers more accurately than humans?', options: ['Finance', 'Education', 'Healthcare', 'Law'], correct: 2, explanation: '"In healthcare, AI systems can now detect certain cancers from medical images with greater accuracy than human doctors."' },
          { q: 'What problem with facial recognition is mentioned in the passage?', options: ['It is too slow', 'It perpetuates biases with higher error rates for some ethnic groups', 'It invades privacy', 'It requires too much data'], correct: 1, explanation: '"Facial recognition systems have demonstrated higher error rates for people of certain ethnic backgrounds."' },
          { q: 'What percentage of jobs could potentially be automated in the next 20 years?', options: ['Up to 20%', 'Up to 30%', 'Up to 40%', 'Up to 50%'], correct: 2, explanation: '"Economists estimate that up to 40% of current jobs could be automated in the next two decades."' },
          { q: 'What approach has the European Union taken to AI regulation?', options: ['No regulation at all', 'Classifying AI by risk and strict requirements for high-risk systems', 'Banning high-risk AI entirely', 'Allowing all AI without restrictions'], correct: 1, explanation: 'The EU "classifies AI applications by risk level and imposes strict requirements on high-risk systems."' },
          { q: 'What does "laissez-faire" most likely mean in paragraph 3?', options: ['Very strict regulation', 'A hands-off approach with little regulation', 'International cooperation', 'A government-controlled system'], correct: 1, explanation: '"Laissez-faire" is contrasted with "excessive regulation" — it means minimal government intervention.' }
        ]
      }
    }
  ],

  // ── LISTENING ─────────────────────────────────────────────
  listening: [
    {
      version: 1,
      title: 'Daily Life Conversations',
      tracks: [
        { label: 'Track 1 — At a travel agency (CD 1 PISTA 1)', file: audioUrl(AUDIO_BASE_BARRON, 'CD 1 PISTA 1.mp3') },
        { label: 'Track 2 — Telephone conversation (CD 1 PISTA 2)', file: audioUrl(AUDIO_BASE_BARRON, 'CD 1 PISTA 2.mp3') }
      ],
      instructions: 'Listen to the audio tracks. These are everyday English conversations at B1 level. Answer the questions based on what you hear.',
      questions: [
        { q: 'What is the main topic of the first conversation?', options: ['Booking a hotel', 'Planning a trip or journey', 'Buying a product', 'Discussing work schedules'], correct: 1, explanation: 'The first track is a typical travel-related conversation.' },
        { q: 'What does the speaker ask the other person to do?', options: ['Come back later', 'Provide personal information', 'Choose from available options', 'Contact someone else'], correct: 2, explanation: 'APTIS listening conversations often involve offering choices or alternatives.' },
        { q: 'What problem is mentioned in the conversation?', options: ['Something is unavailable', 'A price is too high', 'A misunderstanding occurs', 'A deadline is missed'], correct: 0, explanation: 'Everyday conversations typically involve a complication that needs resolving.' },
        { q: 'How does the conversation end?', options: ['With an agreement', 'With a disagreement', 'Without a resolution', 'With a question'], correct: 0, explanation: 'APTIS B1 conversations usually reach a friendly resolution.' },
        { q: 'In the second track, what is the relationship between the speakers?', options: ['Colleagues at work', 'Friends or acquaintances', 'A customer and a professional', 'Teacher and student'], correct: 1, explanation: 'The informal tone of the second track suggests a personal relationship.' },
        { q: 'What is the main purpose of the second conversation?', options: ['To make plans together', 'To complain about a situation', 'To ask for advice', 'To apologize for something'], correct: 0, explanation: 'Making plans is a very common function in APTIS B1 listening tasks.' }
      ]
    },
    {
      version: 2,
      title: 'Practical Conversations',
      tracks: [
        { label: 'Track 1 — At a doctor\'s surgery (CD 1 PISTA 3)', file: audioUrl(AUDIO_BASE_BARRON, 'CD 1 PISTA 3.mp3') },
        { label: 'Track 2 — At a shop (CD 1 PISTA 4)', file: audioUrl(AUDIO_BASE_BARRON, 'CD 1 PISTA 4.mp3') }
      ],
      instructions: 'Listen to the audio tracks and answer the questions based on what you hear.',
      questions: [
        { q: 'Where does the first conversation take place?', options: ['In a hospital', 'In a pharmacy', 'In a medical setting', 'At a gym'], correct: 2, explanation: 'The setting involves a health-related interaction.' },
        { q: 'What information does one speaker need from the other?', options: ['Contact details', 'Medical history or symptoms', 'Payment information', 'Work schedule'], correct: 1, explanation: 'Health-related conversations typically involve the professional gathering information about symptoms.' },
        { q: 'What does the professional recommend?', options: ['Immediate treatment', 'A follow-up appointment', 'Rest and medication', 'A referral to a specialist'], correct: 2, explanation: 'Standard medical advice at B1 level often involves rest and over-the-counter remedies.' },
        { q: 'In the second track, why is the customer visiting the shop?', options: ['To return an item', 'To make a purchase', 'To make a complaint', 'To ask for directions'], correct: 0, explanation: 'Returning items is a common B1-level practical scenario.' },
        { q: 'Does the customer get what they want in the end?', options: ['Yes, fully', 'Partially — they get an alternative', 'No, they are refused', 'The outcome is unclear'], correct: 1, explanation: 'APTIS conversations often involve negotiation with a partial solution offered.' },
        { q: 'What tone is used throughout the second conversation?', options: ['Aggressive and demanding', 'Polite and cooperative', 'Formal and distant', 'Confused and unsure'], correct: 1, explanation: 'B1 APTIS conversations model polite and cooperative communication between speakers.' }
      ]
    },
    {
      version: 3,
      title: 'Social and Work Conversations',
      tracks: [
        { label: 'Track 1 — At the workplace (CD 1 PISTA 5)', file: audioUrl(AUDIO_BASE_BARRON, 'CD 1 PISTA 5.mp3') },
        { label: 'Track 2 — With a neighbor (CD 1 PISTA 6)', file: audioUrl(AUDIO_BASE_BARRON, 'CD 1 PISTA 6.mp3') }
      ],
      instructions: 'Listen to the audio tracks and answer the questions based on what you hear.',
      questions: [
        { q: 'What is the workplace conversation mainly about?', options: ['A new project or assignment', 'A scheduling conflict', 'A performance review', 'Office equipment'], correct: 0, explanation: 'Workplace conversations in B1 materials often center around tasks and assignments.' },
        { q: 'What does one person ask the other to do?', options: ['Work overtime', 'Help with a task', 'Attend a meeting', 'Contact a client'], correct: 1, explanation: 'A common workplace scenario is asking a colleague for assistance.' },
        { q: 'How does the other person respond to the request?', options: ['By refusing', 'By agreeing immediately', 'By asking for more details', 'By suggesting someone else'], correct: 2, explanation: 'In professional conversations, people often ask clarifying questions before agreeing.' },
        { q: 'In the second track, what is the reason for the conversation with the neighbor?', options: ['A noise complaint', 'Borrowing something', 'Discussing local events', 'Asking for help'], correct: 0, explanation: 'Neighbor conversations at B1 level commonly involve domestic issues like noise.' },
        { q: 'How does the situation get resolved?', options: ['One person agrees to change their behavior', 'They disagree and both leave', 'They decide to involve a third party', 'The issue is not resolved'], correct: 0, explanation: 'B1 conversations model conflict resolution through mutual agreement and compromise.' },
        { q: 'What is the overall relationship dynamic between the neighbors?', options: ['Unfriendly and tense', 'Generally polite with a minor issue', 'Very close friends', 'Complete strangers'], correct: 1, explanation: 'B1 neighbor conversations typically portray a polite but practical relationship between neighbors.' }
      ]
    }
  ],

  // ── WRITING ──────────────────────────────────────────────
  writing: [
    {
      version: 1,
      tasks: [
        {
          part: 'Part 1',
          type: 'Short written communication',
          prompt: 'You recently attended an English course at a language school. Write a short note (about 50 words) to your teacher thanking them and mentioning one thing you found particularly useful.',
          wordRange: '40–60 words',
          rubric: [{ criterion: 'Task Completion', description: 'Did you thank the teacher and mention a useful aspect?' }, { criterion: 'Appropriateness', description: 'Is the tone suitable for writing to a teacher?' }, { criterion: 'Language accuracy', description: 'Are grammar and spelling correct at B1 level?' }]
        },
        {
          part: 'Part 2',
          type: 'Short message to a friend',
          prompt: 'A friend is considering moving to your city. Write a message (80–100 words) telling them about the advantages and at least one disadvantage of living there.',
          wordRange: '80–100 words',
          rubric: [{ criterion: 'Content', description: 'Did you include both advantages and a disadvantage?' }, { criterion: 'Organization', description: 'Is the message clearly structured?' }, { criterion: 'Language', description: 'Do you use a range of vocabulary and correct grammar?' }]
        },
        {
          part: 'Part 3',
          type: 'Formal or semi-formal email',
          prompt: 'You saw an advertisement for a part-time job at an international company. Write an email (120–150 words) to apply for the position. Include: why you are interested, your relevant experience, and when you are available.',
          wordRange: '120–150 words',
          rubric: [{ criterion: 'Format', description: 'Did you use appropriate email format and greetings?' }, { criterion: 'Content', description: 'Did you cover all three required points?' }, { criterion: 'Register', description: 'Is the tone formal and professional?' }, { criterion: 'Language', description: 'Are grammar, vocabulary, and spelling accurate?' }]
        }
      ]
    },
    {
      version: 2,
      tasks: [
        {
          part: 'Part 1',
          type: 'Short written communication',
          prompt: 'You borrowed a book from a friend but accidentally damaged it. Write a short note (about 50 words) apologizing and offering to replace it.',
          wordRange: '40–60 words',
          rubric: [{ criterion: 'Task Completion', description: 'Did you apologize and offer to replace the book?' }, { criterion: 'Appropriateness', description: 'Is the tone friendly but sincere?' }, { criterion: 'Language accuracy', description: 'Are grammar and spelling correct?' }]
        },
        {
          part: 'Part 2',
          type: 'Short message to a friend',
          prompt: 'A friend is thinking about taking up a new sport or hobby. Write a message (80–100 words) recommending an activity and explaining why it would be good for them.',
          wordRange: '80–100 words',
          rubric: [{ criterion: 'Content', description: 'Did you recommend an activity with reasons?' }, { criterion: 'Organization', description: 'Is the message logically organized?' }, { criterion: 'Language', description: 'Do you use persuasive and appropriate language?' }]
        },
        {
          part: 'Part 3',
          type: 'Formal email',
          prompt: 'You stayed at a hotel during a holiday, but you experienced several problems during your stay. Write a formal complaint email (120–150 words) to the hotel manager. Include: what the problems were, how they affected your stay, and what you expect as compensation.',
          wordRange: '120–150 words',
          rubric: [{ criterion: 'Format', description: 'Did you use appropriate formal email format?' }, { criterion: 'Content', description: 'Did you describe problems, impact, and compensation request?' }, { criterion: 'Register', description: 'Is the tone formal and assertive but polite?' }, { criterion: 'Language', description: 'Are grammar, vocabulary, and spelling accurate?' }]
        }
      ]
    },
    {
      version: 3,
      tasks: [
        {
          part: 'Part 1',
          type: 'Short written communication',
          prompt: 'You need to cancel plans you made with a friend. Write a short message (about 50 words) apologizing, explaining why you need to cancel, and suggesting a new time to meet.',
          wordRange: '40–60 words',
          rubric: [{ criterion: 'Task Completion', description: 'Did you apologize, explain, and reschedule?' }, { criterion: 'Appropriateness', description: 'Is the tone friendly and considerate?' }, { criterion: 'Language accuracy', description: 'Are grammar and spelling correct?' }]
        },
        {
          part: 'Part 2',
          type: 'Short message to a friend',
          prompt: 'You recently read a book or watched a film that you really enjoyed. Write a message (80–100 words) to a friend recommending it and explaining what you liked most about it.',
          wordRange: '80–100 words',
          rubric: [{ criterion: 'Content', description: 'Did you recommend something and explain what you liked?' }, { criterion: 'Organization', description: 'Is the message clearly structured?' }, { criterion: 'Language', description: 'Do you use descriptive and enthusiastic language?' }]
        },
        {
          part: 'Part 3',
          type: 'Formal email',
          prompt: 'Your local council is planning to close the community sports center to build a shopping mall. Write a formal letter (120–150 words) to the local council objecting to this decision. Include: why the sports center is important to the community, what negative effects the closure would have, and what alternative you would suggest.',
          wordRange: '120–150 words',
          rubric: [{ criterion: 'Format', description: 'Did you use appropriate formal letter format?' }, { criterion: 'Content', description: 'Did you cover all three required points?' }, { criterion: 'Register', description: 'Is the tone formal, persuasive, and respectful?' }, { criterion: 'Language', description: 'Are grammar, vocabulary, and spelling at B1+ level?' }]
        }
      ]
    }
  ]
};

// ── Browser / Node dual export ────────────────────────────
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TOEFL, APTIS };
}
