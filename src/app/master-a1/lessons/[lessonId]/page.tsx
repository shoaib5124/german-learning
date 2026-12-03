
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import AudioButton from "@/components/lessons/AudioButton";

export const metadata: Metadata = {
  title: "German Alphabet A–Z: Pronunciation, Letters & Examples",
  description:
    "Learn the German alphabet from A to Z. Hear letter names, practise pronunciation, understand Ä, Ö, Ü and ß, and learn common German spelling patterns.",
  openGraph: {
    title: "German Alphabet A–Z: Pronunciation & Examples",
    description:
      "A practical beginner guide to German letters, pronunciation, umlauts, ß and spelling exercises.",
    type: "article",
  },
};

const alphabet = [
  { letter: "A", example: "Apfel", meaning: "apple" },
  { letter: "B", example: "Ball", meaning: "ball" },
  { letter: "C", example: "Café", meaning: "café" },
  { letter: "D", example: "Danke", meaning: "thank you" },
  { letter: "E", example: "Ente", meaning: "duck" },
  { letter: "F", example: "Fisch", meaning: "fish" },
  { letter: "G", example: "Garten", meaning: "garden" },
  { letter: "H", example: "Haus", meaning: "house" },
  { letter: "I", example: "Insel", meaning: "island" },
  { letter: "J", example: "Ja", meaning: "yes" },
  { letter: "K", example: "Kind", meaning: "child" },
  { letter: "L", example: "Lampe", meaning: "lamp" },
  { letter: "M", example: "Mutter", meaning: "mother" },
  { letter: "N", example: "Name", meaning: "name" },
  { letter: "O", example: "Obst", meaning: "fruit" },
  { letter: "P", example: "Pizza", meaning: "pizza" },
  { letter: "Q", example: "Quelle", meaning: "source" },
  { letter: "R", example: "Regen", meaning: "rain" },
  { letter: "S", example: "Sonne", meaning: "sun" },
  { letter: "T", example: "Tisch", meaning: "table" },
  { letter: "U", example: "Uhr", meaning: "clock" },
  { letter: "V", example: "Vater", meaning: "father" },
  { letter: "W", example: "Wasser", meaning: "water" },
  { letter: "X", example: "Xylophon", meaning: "xylophone" },
  { letter: "Y", example: "Yoga", meaning: "yoga" },
  { letter: "Z", example: "Zeit", meaning: "time" },
];

const pronunciation = [
  { letter: "A", name: "A", ipa: "[aː]", guide: "ah" },
  { letter: "B", name: "Be", ipa: "[beː]", guide: "beh" },
  { letter: "C", name: "Ce", ipa: "[tseː]", guide: "tseh" },
  { letter: "D", name: "De", ipa: "[deː]", guide: "deh" },
  { letter: "E", name: "E", ipa: "[eː]", guide: "long eh" },
  { letter: "F", name: "Eff", ipa: "[ɛf]", guide: "eff" },
  { letter: "G", name: "Ge", ipa: "[ɡeː]", guide: "geh" },
  { letter: "H", name: "Ha", ipa: "[haː]", guide: "hah" },
  { letter: "I", name: "I", ipa: "[iː]", guide: "ee" },
  { letter: "J", name: "Jot", ipa: "[jɔt]", guide: "yot" },
  { letter: "K", name: "Ka", ipa: "[kaː]", guide: "kah" },
  { letter: "L", name: "Ell", ipa: "[ɛl]", guide: "ell" },
  { letter: "M", name: "Em", ipa: "[ɛm]", guide: "em" },
  { letter: "N", name: "En", ipa: "[ɛn]", guide: "en" },
  { letter: "O", name: "O", ipa: "[oː]", guide: "oh" },
  { letter: "P", name: "Pe", ipa: "[peː]", guide: "peh" },
  { letter: "Q", name: "Ku", ipa: "[kuː]", guide: "koo" },
  { letter: "R", name: "Er", ipa: "[ɛʁ]", guide: "air (approx.)" },
  { letter: "S", name: "Es", ipa: "[ɛs]", guide: "ess" },
  { letter: "T", name: "Te", ipa: "[teː]", guide: "teh" },
  { letter: "U", name: "U", ipa: "[uː]", guide: "oo" },
  { letter: "V", name: "Vau", ipa: "[faʊ̯]", guide: "fow" },
  { letter: "W", name: "We", ipa: "[veː]", guide: "veh" },
  { letter: "X", name: "Ix", ipa: "[ɪks]", guide: "iks" },
  { letter: "Y", name: "Ypsilon", ipa: "[ˈʏpsilɔn]", guide: "üpsilon" },
  { letter: "Z", name: "Zett", ipa: "[tsɛt]", guide: "tset" },
];

const specialCharacters = [
  {
    letter: "Ä ä",
    name: "A-Umlaut",
    sound:
      "Ä has a sound similar to the vowel in English bed. The exact sound depends on whether the vowel is short or long.",
    examples: "Äpfel (apples), Mädchen (girl)",
    audioText: "Ä",
  },
  {
    letter: "Ö ö",
    name: "O-Umlaut",
    sound:
      "Round your lips as if saying oh, but position your tongue as if saying eh. Keep your lips rounded while making the sound.",
    examples: "Öl (oil), schön (beautiful)",
    audioText: "Ö",
  },
  {
    letter: "Ü ü",
    name: "U-Umlaut",
    sound:
      "Round your lips as if saying oo, but keep your tongue in the position used for ee. Do not pronounce it as an ordinary English oo.",
    examples: "über (over), fünf (five)",
    audioText: "Ü",
  },
  {
    letter: "ß",
    name: "Eszett / scharfes S",
    sound:
      "ß represents an unvoiced s sound, like ss in Wasser. It is not pronounced as a separate syllable.",
    examples: "Straße (street), Fuß (foot)",
    audioText: "Eszett",
  },
];

const pronunciationRules = [
  {
    title: "W and V",
    rule:
      "German W is pronounced like English V. In many native German words, V sounds like English F. However, V in some borrowed words has an /v/ sound.",
    examples: "Wasser (water) · Vater (father) · Vase (vase)",
    audioText: "Wasser, Vater, Vase",
  },
  {
    title: "J and Z",
    rule:
      "German J sounds like the beginning of English yes. German Z is pronounced /ts/, like the ending sound in cats.",
    examples: "Ja (yes) · Junge (boy) · Zeit (time)",
    audioText: "Ja, Junge, Zeit",
  },
  {
    title: "S at the beginning and end of words",
    rule:
      "At the beginning of many German words before a vowel, S sounds like English Z. At the end of a word, it is usually an unvoiced s. Initial sp and st are commonly pronounced shp and sht.",
    examples: "Sonne (sun) · Haus (house) · spielen (to play) · Stadt (city)",
    audioText: "Sonne, Haus, spielen, Stadt",
  },
  {
    title: "CH: ich-Laut and ach-Laut",
    rule:
      "German CH has two important sounds. In ich, it is a soft sound made near the front of the mouth. In Bach, it is a rougher sound made further back in the mouth.",
    examples: "ich (I) · nicht (not) · Bach (stream) · Buch (book)",
    audioText: "ich, nicht, Bach, Buch",
  },
  {
    title: "The German R",
    rule:
      "In many standard German accents, R is pronounced at the back of the throat. Its pronunciation varies by region. In some regions, it can also be pronounced with the tongue.",
    examples: "Regen (rain) · rot (red) · Brot (bread)",
    audioText: "Regen, rot, Brot",
  },
  {
    title: "The letter H",
    rule:
      "At the beginning of a word, H is pronounced with a light breath. After a vowel, it can indicate that the vowel is long and is not pronounced as a separate h sound.",
    examples: "Haus (house) · gehen (to go) · sehen (to see)",
    audioText: "Haus, gehen, sehen",
  },
];

const spellingPatterns = [
  {
    pattern: "EI",
    sound: "Sounds like the English word eye.",
    examples: "mein (my) · drei (three) · Zeit (time)",
    audioText: "mein, drei, Zeit",
  },
  {
    pattern: "IE",
    sound: "Usually represents a long ee sound.",
    examples: "Liebe (love) · sieben (seven) · viel (much)",
    audioText: "Liebe, sieben, viel",
  },
  {
    pattern: "EU / ÄU",
    sound: "Both are pronounced similarly to oy in the English word boy.",
    examples: "heute (today) · Häuser (houses) · Freund (friend)",
    audioText: "heute, Häuser, Freund",
  },
  {
    pattern: "SCH",
    sound: "Sounds like sh in the English word ship.",
    examples: "Schule (school) · Fisch (fish) · schreiben (to write)",
    audioText: "Schule, Fisch, schreiben",
  },
  {
    pattern: "SP / ST",
    sound:
      "At the beginning of a word or syllable, these combinations commonly sound like shp and sht.",
    examples: "Sport · sprechen · Stadt · stehen",
    audioText: "Sport, sprechen, Stadt, stehen",
  },
  {
    pattern: "QU",
    sound: "Usually pronounced /kv/, similar to kv in the English word quick.",
    examples: "Quelle (source) · Qualität (quality)",
    audioText: "Quelle, Qualität",
  },
  {
    pattern: "CK",
    sound: "Represents a /k/ sound, usually after a short vowel.",
    examples: "backen (to bake) · Ecke (corner)",
    audioText: "backen, Ecke",
  },
  {
    pattern: "PF",
    sound:
      "A combination of p and f. Try to pronounce both sounds together without adding an extra vowel.",
    examples: "Pferd (horse) · Apfel (apple)",
    audioText: "Pferd, Apfel",
  },
];

const questions = [
  {
    question: "How many basic letters are in the German alphabet?",
    options: ["24", "26", "30"],
    answer: "26",
    explanation:
      "The basic German alphabet has 26 letters, from A to Z.",
  },
  {
    question: "What is the German name of the letter J?",
    options: ["Jot", "Jah", "Je"],
    answer: "Jot",
    explanation:
      "The letter J is called Jot in German. Its name sounds approximately like yot.",
  },
  {
    question: "How is W pronounced in German words such as Wasser?",
    options: ["Like English W", "Like English V", "Like English F"],
    answer: "Like English V",
    explanation:
      "German W is pronounced /v/, similar to the English V sound.",
  },
  {
    question: "Which character appears in the German word Straße?",
    options: ["Ü", "ß", "Ö"],
    answer: "ß",
    explanation:
      "Straße uses ß, which is called Eszett or scharfes S.",
  },
  {
    question: "Which combination usually represents a long ee sound?",
    options: ["EI", "IE", "EU"],
    answer: "IE",
    explanation:
      "IE usually represents a long /iː/ sound, as in Liebe.",
  },
  {
    question: "Which combination sounds like sh in ship?",
    options: ["CH", "SCH", "QU"],
    answer: "SCH",
    explanation:
      "SCH represents the /ʃ/ sound, similar to English sh.",
  },
  {
    question: "What is the German name of the letter Q?",
    options: ["Qu", "Ku", "Ka"],
    answer: "Ku",
    explanation:
      "The German letter name for Q is Ku, pronounced /kuː/.",
  },
];

const faqs = [
  {
    question: "How many letters are in the German alphabet?",
    answer:
      "The basic German alphabet has 26 letters, from A to Z. German writing also uses Ä, Ö, Ü and ß. These are important characters, but they are not four additional letters in the basic A–Z sequence.",
  },
  {
    question: "Is the German alphabet the same as the English alphabet?",
    answer:
      "Both languages use the same 26 basic Latin letters. However, German letter names and pronunciation rules are different. German also uses the characters Ä, Ö, Ü and ß.",
  },
  {
    question: "How do you pronounce the German alphabet?",
    answer:
      "Each letter has its own German name. For example, B is Be, J is Jot, W is We and Z is Zett. Use the pronunciation table and audio buttons to listen to the names and practise saying them.",
  },
  {
    question: "What are Ä, Ö and Ü called?",
    answer:
      "They are called Umlaute. They are modified vowel characters with their own sounds. They are important in German spelling and can change the meaning of a word.",
  },
  {
    question: "Is ß a letter in the German alphabet?",
    answer:
      "The basic alphabet contains 26 letters. ß is a special German character called Eszett or scharfes S. It represents an unvoiced s sound and is used according to German spelling rules.",
  },
  {
    question: "What is the difference between ß and ss?",
    answer:
      "Both represent an unvoiced s sound. In standard German spelling, ß is generally written after a long vowel or diphthong, while ss follows a short stressed vowel. For example, Straße uses ß, while Wasser uses ss.",
  },
  {
    question: "How do I spell my name in German?",
    answer:
      "Say the German name of each letter in your name. For example, Anna is spelled A – N – N – A, or A – En – En – A. You can practise with the German alphabet pronunciation table above.",
  },
  {
    question: "How can I type German umlauts and ß?",
    answer:
      "You can use a German keyboard layout or your device's language and keyboard settings. You can also use the character viewer or appropriate keyboard shortcuts on your operating system.",
  },
];

export default function GermanAlphabetPage() {
  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: "German Alphabet A–Z: Pronunciation and Examples",
    description:
      "A beginner German lesson covering the 26 basic letters, letter names, pronunciation, umlauts, Eszett and common spelling patterns.",
    educationalLevel: "Beginner",
    learningResourceType: "Lesson",
    inLanguage: "en",
    teaches: [
      "The 26 basic German letters",
      "German letter names and pronunciation",
      "German umlauts and Eszett",
      "Common German pronunciation patterns",
      "German spelling combinations",
      "Spelling names and simple words in German",
    ],
  };

  return (
    <main className="min-h-screen bg-[#FFF9F1] text-[#191D20]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(learningResourceSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* Lesson header */}
      <header className="px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-20">
        <div className="mx-auto w-full max-w-[1440px]">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 text-sm text-[#777777] sm:text-base"
          >
            <Link href="/" className="transition-colors hover:text-[#D92724]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/master-a1"
              className="transition-colors hover:text-[#D92724]"
            >
              Master A1
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-medium text-[#191D20]">
              German Alphabet
            </span>
          </nav>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-[#D92724] px-3 py-2 text-xs font-bold tracking-wide text-white sm:text-sm">
                LESSON 01
              </span>
              <span className="text-sm font-medium text-[#666666] sm:text-base">
                German A1 · Beginner
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              German <span className="text-[#D92724]">Alphabet</span>
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-[#555555] sm:text-lg sm:leading-9 lg:text-xl">
              Learn all 26 German letters, discover how to pronounce them,
              understand Ä, Ö, Ü and ß, and practise reading and spelling
              simple German words. Listen to the examples and follow the
              exercises to build a strong foundation in German.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#666666] sm:text-base">
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-5 w-5 text-[#D92724]" />
                15–20 minutes
              </span>
              <span>Beginner level</span>
              <span>Reading + Listening + Practice</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1440px] space-y-14 px-4 pb-20 sm:space-y-16 sm:px-6 sm:pb-24 lg:space-y-20 lg:px-8">

        {/* Learning objectives */}
        <section
          aria-labelledby="learning-objectives"
          className="rounded-2xl border border-[#E9DCCB] bg-white p-6 sm:p-8 lg:p-10"
        >
          <h2
            id="learning-objectives"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            What You Will Learn
          </h2>

          <p className="mt-3 text-base leading-8 text-[#666666] sm:text-lg">
            After completing this lesson, you should be able to:
          </p>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Recognise all 26 basic German letters.",
              "Say the German names of individual letters.",
              "Understand and pronounce Ä, Ö, Ü and ß.",
              "Recognise common German pronunciation patterns.",
              "Read simple words using common letter combinations.",
              "Spell your name using German letter names.",
            ].map((objective) => (
              <li
                key={objective}
                className="flex items-start gap-3 text-base leading-7 text-[#414141] sm:text-lg"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 font-bold text-[#D92724]"
                >
                  ✓
                </span>
                {objective}
              </li>
            ))}
          </ul>
        </section>

        {/* Introduction */}
        <section aria-labelledby="alphabet-introduction">
          <h2
            id="alphabet-introduction"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            1. Introduction to the German Alphabet
          </h2>

          <div className="mt-5 max-w-5xl space-y-4 text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            <p>
              German uses the same 26 basic Latin letters as English, from A
              to Z. However, the names of the letters and the sounds they
              represent are not always the same. For example, German W sounds
              like English V, while German J sounds like the beginning of
              English yes.
            </p>

            <p>
              German spelling also uses three modified vowels: Ä, Ö and Ü.
              These are called umlauts. Another special character, ß, is
              known as Eszett or scharfes S. You will encounter these
              characters in everyday German words.
            </p>
          </div>

          <div className="mt-7 max-w-5xl rounded-xl border-l-4 border-[#D92724] bg-white p-5 sm:p-7">
            <p className="text-base leading-8 text-[#414141] sm:text-lg">
              <strong>Remember:</strong> The basic German alphabet contains
              26 letters. Ä, Ö and Ü are additional vowel characters, while
              ß is a special character used in German spelling. They do not
              add four more letters to the basic A–Z sequence.
            </p>
          </div>
        </section>

        {/* Alphabet cards */}
        <section aria-labelledby="german-alphabet-a-to-z">
          <h2
            id="german-alphabet-a-to-z"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            2. German Alphabet A to Z: All 26 Letters
          </h2>

          <p className="mt-5 max-w-5xl text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            Explore each letter with a German example and its English
            meaning. Use the audio button to listen to the word, then repeat
            it aloud. Pay particular attention to letters such as J, V, W
            and Z because their sounds differ from English.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8">
            {alphabet.map((item) => (
              <article
                key={item.letter}
                className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-[#E9DCCB] bg-white p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#D92724]/50 hover:shadow-md sm:min-h-44 sm:p-5"
              >
                <span className="text-4xl font-extrabold text-[#D92724] sm:text-5xl">
                  {item.letter}
                </span>

                <span className="mt-4 text-lg font-semibold text-[#191D20]">
                  {item.example}
                </span>

                <span className="mt-1 text-sm text-[#777777] sm:text-base">
                  {item.meaning}
                </span>

                <div className="mt-4">
                  <AudioButton text={item.example} />
                </div>
              </article>
            ))}
          </div>

          <p className="mt-5 max-w-5xl text-sm leading-7 text-[#777777] sm:text-base">
            Note: Some letters, especially C, X and Y, appear more often in
            borrowed or international words. Their pronunciation can depend
            on the word's origin. For example, Café is a borrowed word.
          </p>
        </section>

        {/* Letter names */}
        <section aria-labelledby="alphabet-pronunciation">
          <h2
            id="alphabet-pronunciation"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            3. German Alphabet Pronunciation: Letter Names A to Z
          </h2>

          <div className="mt-5 max-w-5xl space-y-4 text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            <p>
              Every letter has a German name. These names are what you say
              when spelling a word, giving your name or identifying an
              individual letter. For example, the German name of W is We,
              while its sound inside the word Wasser is /v/.
            </p>

            <p>
              The table includes the German letter name, its IPA
              pronunciation and an approximate guide. The English-style
              guide is only a starting point because English spelling
              cannot represent every German sound exactly.
            </p>
          </div>

          <div className="mt-7 overflow-x-auto rounded-xl border border-[#E9DCCB] bg-white">
            <table className="w-full min-w-[760px] border-collapse text-left text-base">
              <caption className="sr-only">
                German alphabet letter names and pronunciation
              </caption>

              <thead className="bg-[#FFF1E9] text-[#191D20]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-bold">
                    Letter
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold">
                    German name
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold">
                    IPA
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold">
                    Approximate guide
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold">
                    Audio
                  </th>
                </tr>
              </thead>

              <tbody>
                {pronunciation.map((item, index) => (
                  <tr
                    key={item.letter}
                    className={
                      index % 2 === 0 ? "bg-white" : "bg-[#FFFCF7]"
                    }
                  >
                    <th
                      scope="row"
                      className="border-t border-[#F0E7DC] px-5 py-3 font-bold text-[#D92724]"
                    >
                      {item.letter}
                    </th>

                    <td className="border-t border-[#F0E7DC] px-5 py-3 text-[#414141]">
                      {item.name}
                    </td>

                    <td className="border-t border-[#F0E7DC] px-5 py-3 font-medium text-[#414141]">
                      {item.ipa}
                    </td>

                    <td className="border-t border-[#F0E7DC] px-5 py-3 text-[#666666]">
                      {item.guide}
                    </td>

                    <td className="border-t border-[#F0E7DC] px-5 py-3">
                      <AudioButton text={item.name} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 max-w-5xl rounded-xl bg-white p-5 sm:p-7">
            <h3 className="text-lg font-bold sm:text-xl">
              What is the difference between a letter name and a letter sound?
            </h3>

            <p className="mt-3 text-base leading-8 text-[#555555] sm:text-lg">
              A letter name is what you call a letter when spelling it.
              A letter sound is the sound it represents inside a word.
              For example:
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-[#FFF9F1] p-4">
                <p className="font-bold text-[#D92724]">Letter name</p>
                <p className="mt-2 text-base text-[#414141]">
                  W is called We (/veː/).
                </p>
              </div>

              <div className="rounded-lg bg-[#FFF9F1] p-4">
                <p className="font-bold text-[#D92724]">Sound in a word</p>
                <p className="mt-2 text-base text-[#414141]">
                  W in Wasser sounds like English V.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Practical spelling */}
        <section
          aria-labelledby="spelling-names"
          className="rounded-2xl border border-[#E9DCCB] bg-white p-6 sm:p-8 lg:p-10"
        >
          <div className="max-w-4xl">
            <span className="text-sm font-bold uppercase tracking-wider text-[#D92724]">
              Everyday German
            </span>

            <h2
              id="spelling-names"
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              4. How to Spell Your Name in German
            </h2>

            <p className="mt-5 text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
              You may need to spell your name when making an appointment,
              filling out a form or sharing personal information. In German,
              you can say the name of each letter separately.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="rounded-xl border border-[#E9DCCB] bg-[#FFFCF7] p-5 sm:p-7">
              <h3 className="text-xl font-bold sm:text-2xl">
                A simple conversation
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="font-bold text-[#191D20]">
                    A: Wie heißt du?
                  </p>
                  <p className="mt-1 text-sm text-[#777777]">
                    What is your name?
                  </p>
                  <AudioButton text="Wie heißt du?" />
                </div>

                <div>
                  <p className="font-bold text-[#191D20]">
                    B: Ich heiße Anna.
                  </p>
                  <p className="mt-1 text-sm text-[#777777]">
                    My name is Anna.
                  </p>
                  <AudioButton text="Ich heiße Anna." />
                </div>

                <div>
                  <p className="font-bold text-[#191D20]">
                    A: Wie schreibt man Anna?
                  </p>
                  <p className="mt-1 text-sm text-[#777777]">
                    How do you spell Anna?
                  </p>
                  <AudioButton text="Wie schreibt man Anna?" />
                </div>

                <div>
                  <p className="font-bold text-[#191D20]">
                    B: A – N – N – A.
                  </p>
                  <p className="mt-1 text-sm text-[#777777]">
                    A – N – N – A.
                  </p>
                  <AudioButton text="A, En, En, A" />
                </div>
              </div>
            </article>

            <article className="rounded-xl border border-[#E9DCCB] bg-[#FFFCF7] p-5 sm:p-7">
              <h3 className="text-xl font-bold sm:text-2xl">
                Spell a word letter by letter
              </h3>

              <p className="mt-3 text-base leading-8 text-[#666666]">
                Here is another example. The German word WOLF means wolf.
                When spelling it aloud, use the German name of each letter.
              </p>

              <div className="mt-6 rounded-lg border border-[#E9DCCB] bg-white p-5">
                <p className="text-sm font-semibold uppercase tracking-wide text-[#777777]">
                  Written word
                </p>
                <p className="mt-2 text-3xl font-extrabold tracking-widest text-[#D92724]">
                  W – O – L – F
                </p>

                <div className="mt-5 border-t border-[#F0E7DC] pt-5">
                  <p className="text-sm font-semibold uppercase tracking-wide text-[#777777]">
                    German letter names
                  </p>
                  <p className="mt-2 text-xl font-bold text-[#191D20]">
                    We – O – Ell – Eff
                  </p>
                  <div className="mt-3">
                    <AudioButton text="We, O, Ell, Eff" />
                  </div>
                </div>
              </div>

              <p className="mt-5 text-base leading-8 text-[#555555]">
                Practise with your own first name and surname. Say every
                letter using its German name rather than its English name.
              </p>
            </article>
          </div>

          <div className="mt-8 rounded-xl border border-[#E9DCCB] p-5 sm:p-7">
            <h3 className="text-xl font-bold sm:text-2xl">
              Quick spelling practice
            </h3>

            <div className="mt-5 space-y-4">
              <details className="rounded-lg bg-[#FFFCF7] p-4">
                <summary className="cursor-pointer font-semibold text-[#191D20]">
                  How do you spell Anna using German letter names?
                </summary>
                <p className="mt-3 text-base leading-8 text-[#555555]">
                  A – En – En – A.
                </p>
              </details>

              <details className="rounded-lg bg-[#FFFCF7] p-4">
                <summary className="cursor-pointer font-semibold text-[#191D20]">
                  What is the German name of W?
                </summary>
                <p className="mt-3 text-base leading-8 text-[#555555]">
                  We, pronounced approximately like veh.
                </p>
              </details>

              <details className="rounded-lg bg-[#FFFCF7] p-4">
                <summary className="cursor-pointer font-semibold text-[#191D20]">
                  How do you spell WOLF?
                </summary>
                <p className="mt-3 text-base leading-8 text-[#555555]">
                  We – O – Ell – Eff.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* Special characters */}
        <section aria-labelledby="special-german-characters">
          <h2
            id="special-german-characters"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            5. Special German Characters: Ä, Ö, Ü and ß
          </h2>

          <p className="mt-5 max-w-5xl text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            German uses three umlaut vowels: Ä, Ö and Ü. They have their
            own sounds and can change the meaning of a word. The character
            ß is called Eszett or scharfes S. It represents an unvoiced s
            sound.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {specialCharacters.map((item) => (
              <article
                key={item.letter}
                className="rounded-2xl border border-[#E9DCCB] bg-white p-6 sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E9] text-3xl font-extrabold text-[#D92724] sm:h-20 sm:w-20 sm:text-4xl">
                    {item.letter}
                  </span>

                  <h3 className="text-lg font-bold text-[#191D20] sm:text-xl">
                    {item.name}
                  </h3>
                </div>

                <p className="mt-5 text-base leading-8 text-[#555555]">
                  {item.sound}
                </p>

                <div className="mt-5 rounded-lg bg-[#FFF9F1] p-4">
                  <p className="text-sm font-semibold text-[#777777]">
                    Examples
                  </p>
                  <p className="mt-2 text-base font-bold leading-7 text-[#191D20]">
                    {item.examples}
                  </p>
                </div>

                <div className="mt-4">
                  <AudioButton text={item.audioText} />
                </div>
              </article>
            ))}
          </div>

          <div className="mt-7 max-w-5xl rounded-xl border-l-4 border-[#D92724] bg-white p-5 sm:p-7">
            <h3 className="text-lg font-bold sm:text-xl">
              When do you use ß or ss?
            </h3>

            <p className="mt-3 text-base leading-8 text-[#555555] sm:text-lg">
              Both ß and ss represent an unvoiced s sound, but German
              spelling rules determine which one to use. Generally, ß
              follows a long vowel or diphthong, while ss follows a short
              stressed vowel.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-[#FFF9F1] p-4">
                <p className="font-bold text-[#D92724]">ß</p>
                <p className="mt-2 text-base text-[#414141]">
                  Straße (street) · Fuß (foot)
                </p>
              </div>

              <div className="rounded-lg bg-[#FFF9F1] p-4">
                <p className="font-bold text-[#D92724]">ss</p>
                <p className="mt-2 text-base text-[#414141]">
                  Wasser (water) · müssen (must)
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-[#777777] sm:text-base">
              You may also encounter the capital form ẞ in uppercase
              German writing.
            </p>
          </div>
        </section>

        {/* Vowels and consonants */}
        <section aria-labelledby="german-vowels-consonants">
          <h2
            id="german-vowels-consonants"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            6. German Vowels and Consonants
          </h2>

          <p className="mt-5 max-w-5xl text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            German letters can be grouped into vowels and consonants.
            Understanding this difference helps you recognise how words
            are formed and why some combinations affect pronunciation.
          </p>

          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#E9DCCB] bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#191D20] sm:text-2xl">
                German vowels
              </h3>

              <div className="mt-5 flex flex-wrap gap-3">
                {["A", "E", "I", "O", "U", "Ä", "Ö", "Ü"].map((letter) => (
                  <span
                    key={letter}
                    className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF1E9] text-xl font-bold text-[#D92724] sm:h-16 sm:w-16 sm:text-2xl"
                  >
                    {letter}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-base leading-8 text-[#666666] sm:text-lg">
                The five basic vowels are A, E, I, O and U. German also
                uses Ä, Ö and Ü. Vowels are produced without blocking the
                airflow in the mouth.
              </p>
            </article>

            <article className="rounded-2xl border border-[#E9DCCB] bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#191D20] sm:text-2xl">
                German consonants
              </h3>

              <p className="mt-5 text-base leading-8 text-[#666666] sm:text-lg">
                The other 21 basic letters are consonants. Examples
                include B, D, F, K, M, S and T. Consonants are produced
                with some narrowing or closure of the airflow.
              </p>

              <div className="mt-6 rounded-lg bg-[#FFF9F1] p-4">
                <p className="font-semibold text-[#191D20]">
                  Example
                </p>
                <p className="mt-2 text-base leading-8 text-[#555555]">
                  In the word Haus, H and S are consonants, while A and
                  U are vowels.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Pronunciation rules */}
        <section aria-labelledby="german-pronunciation-rules">
          <h2
            id="german-pronunciation-rules"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            7. Important German Pronunciation Rules
          </h2>

          <p className="mt-5 max-w-5xl text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            Some German letters have sounds that differ from English.
            Their pronunciation can also depend on their position in a
            word or the letters around them. Learn these common patterns
            with the examples below.
          </p>

          <div className="mt-7 space-y-4">
            {pronunciationRules.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-[#E9DCCB] bg-white p-5 sm:p-6"
              >
                <h3 className="text-lg font-bold text-[#191D20] sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-base leading-8 text-[#414141] sm:text-lg">
                  {item.rule}
                </p>

                <p className="mt-3 border-t border-[#F0E7DC] pt-3 text-sm leading-7 text-[#777777] sm:text-base">
                  <strong className="text-[#414141]">Examples:</strong>{" "}
                  {item.examples}
                </p>

                <div className="mt-4">
                  <AudioButton text={item.audioText} />
                </div>
              </article>
            ))}
          </div>

          <p className="mt-5 text-sm leading-7 text-[#777777] sm:text-base">
            These are useful pronunciation patterns, not rules without
            exceptions. Borrowed words, regional accents and word position
            can affect pronunciation.
          </p>
        </section>

        {/* Letter combinations */}
        <section aria-labelledby="german-spelling-patterns">
          <h2
            id="german-spelling-patterns"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            8. Common German Letter Combinations
          </h2>

          <p className="mt-5 max-w-5xl text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            In German, two or more letters can work together to represent
            a particular sound. Learning these combinations makes it easier
            to read unfamiliar words without pronouncing every letter
            separately.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {spellingPatterns.map((item) => (
              <article
                key={item.pattern}
                className="rounded-xl border border-[#E9DCCB] bg-white p-5 sm:p-6"
              >
                <h3 className="text-xl font-bold text-[#D92724]">
                  {item.pattern}
                </h3>

                <p className="mt-3 text-base leading-8 text-[#414141]">
                  {item.sound}
                </p>

                <p className="mt-3 text-sm leading-7 text-[#777777] sm:text-base">
                  <strong className="text-[#414141]">Examples:</strong>{" "}
                  {item.examples}
                </p>

                <div className="mt-4">
                  <AudioButton text={item.audioText} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Quiz */}
        <section aria-labelledby="alphabet-practice">
          <h2
            id="alphabet-practice"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            9. German Alphabet Practice Quiz
          </h2>

          <p className="mt-5 max-w-5xl text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            Test your understanding of the German alphabet, letter names,
            special characters and pronunciation patterns. Choose your
            answer mentally before revealing the correct answer.
          </p>

          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {questions.map((item, index) => (
              <article
                key={item.question}
                className="rounded-xl border border-[#E9DCCB] bg-white p-5 sm:p-7"
              >
                <h3 className="text-lg font-bold leading-8 text-[#191D20] sm:text-xl">
                  {index + 1}. {item.question}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((option) => (
                    <li
                      key={option}
                      className="rounded-lg bg-[#FFF9F1] px-3 py-2 text-sm font-medium text-[#414141] sm:text-base"
                    >
                      {option}
                    </li>
                  ))}
                </ul>

                <details className="mt-5 border-t border-[#F0E7DC] pt-4">
                  <summary className="cursor-pointer text-base font-semibold text-[#D92724] hover:text-[#A51E1B]">
                    Reveal answer
                  </summary>

                  <div className="mt-4 rounded-lg bg-[#FFF9F1] p-4">
                    <p className="text-base font-bold text-[#191D20]">
                      Correct answer: {item.answer}
                    </p>

                    <p className="mt-2 text-base leading-8 text-[#555555]">
                      {item.explanation}
                    </p>
                  </div>
                </details>
              </article>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="german-alphabet-faq">
          <h2
            id="german-alphabet-faq"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            10. Frequently Asked Questions About the German Alphabet
          </h2>

          <div className="mt-7 max-w-5xl space-y-3">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-[#E9DCCB] bg-white p-5 sm:p-6"
              >
                <summary className="cursor-pointer list-none pr-6 text-base font-bold leading-7 text-[#191D20] marker:hidden sm:text-lg">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="float-right text-xl text-[#D92724] group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="mt-4 border-t border-[#F0E7DC] pt-4 text-base leading-8 text-[#555555] sm:text-lg">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Summary */}
        <section
          aria-labelledby="alphabet-summary"
          className="rounded-2xl border border-[#E9DCCB] bg-white p-6 sm:p-8 lg:p-10"
        >
          <h2
            id="alphabet-summary"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            What to Remember About the German Alphabet
          </h2>

          <div className="mt-5 max-w-5xl space-y-4 text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            <p>
              The basic German alphabet has 26 letters. Each letter has
              a German name, and some letters have different sounds from
              their English equivalents. German also uses Ä, Ö, Ü and ß
              in everyday writing.
            </p>

            <p>
              Practise the letter names, listen to the example words and
              review the common combinations. Most importantly, try
              spelling your own name aloud. Regular short practice will
              help you recognise German letters and read simple words
              more confidently.
            </p>
          </div>
        </section>

        {/* Lesson navigation */}
        <nav
          aria-label="Lesson navigation"
          className="flex flex-col gap-4 border-t border-[#E9DCCB] pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <Link
            href="/master-a1"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-[#E9DCCB] bg-white px-6 py-3 text-base font-semibold text-[#191D20] transition-colors hover:border-[#D92724] hover:text-[#D92724]"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Master A1
          </Link>

          <Link
            href="/master-a1/lessons/greetings"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#191D20] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#D92724]"
          >
            Next Lesson: Greetings
            <ArrowRight className="h-5 w-5" />
          </Link>
        </nav>
      </div>
    </main>
  );
}
