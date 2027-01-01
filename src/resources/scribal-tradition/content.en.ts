import type { NotesContent } from './content';

const en: NotesContent = {
  subtitle: 'Course Notes | Transmission and Translation Lecture Series | Bible Society of Taiwan',
  author: '蟻安廷',
  date: '2025-08-16',
  dateLabel: '16 August 2025',
  intro: {
    heading: 'Starting Small: The Marginal Note “Some Ancient Manuscripts…” in the Union Version',
    quote: 'Example: Matt 1:25, “Some ancient manuscripts: ‘until she bore her firstborn son’”',
  },
  sections: [
    {
      id: 'rediscovery',
      title: 'The Manuscript Hunters’ “Rediscovery”',
      items: [
        { kind: 'bullet', text: 'Tischendorf’s Journey to the Near East' },
        {
          kind: 'detail',
          detail: {
            title: 'The “Discovery” at St. Catherine’s Monastery on Mount Sinai: 1844 and 1859',
            groups: [
              {
                title: 'Tischendorf’s Discovery Story',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Tischendorf saw a monk burning parchment to keep warm. He realized it was a Greek manuscript of the Old Testament.',
                  },
                ],
              },
              {
                title: 'Codex Sinaiticus Details',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Fourth-century majuscule manuscript',
                        detail: '(Codex Sinaiticus; GA 01)',
                      },
                      {
                        label:
                          'Preserves almost the entire Old Testament (Septuagint) and New Testament',
                      },
                      {
                        label: 'Held today at',
                        detail:
                          'the British Library, Leipzig, St. Petersburg, and St. Catherine’s Monastery',
                      },
                    ],
                    credit: '© The British Library Board',
                  },
                  {
                    kind: 'callout',
                    title: 'Digitization note:',
                    paragraphs: [
                      'Fortunately, all of the content is now digitized. Through the international Codex Sinaiticus Project, the entire manuscript has been fully digitized and made available to the world. You can see it here:',
                    ],
                    link: {
                      label: 'codexsinaiticus.org',
                      href: 'https://www.codexsinaiticus.org/en/',
                    },
                  },
                ],
              },
              {
                title: 'Scholarly Doubts',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Later scholars questioned whether this story is plausible. After all, the monastery had a long tradition of valuing manuscripts. The monks took great care to protect their manuscripts, so the idea that precious manuscripts were used to light a fire seems unlikely.',
                  },
                  {
                    kind: 'paragraph',
                    text: 'The fact is that he took these manuscripts back to Germany, and scholars also wonder whether he obtained them through a legitimate channel at the time. The monastery officially considers Codex Sinaiticus stolen, and Tischendorf’s receipt is still displayed on the wall.',
                  },
                  {
                    kind: 'paragraph',
                    text: 'Although the 1868 deed of gift was later found to prove legitimacy, when Tischendorf took the manuscript in 1859 the monastery had no archbishop, so the legality of the gift remains doubtful. Or was it really as the story says? The mystery is still disputed today.',
                  },
                ],
              },
            ],
          },
        },
        {
          kind: 'bullet',
          text: 'A Research Breakthrough in the Nineteenth Century: Deciphering and Searching for Ancient Manuscripts',
        },
      ],
      scholar: 'Constantin von Tischendorf (1815-1874)',
    },
    {
      id: 'vatican',
      title: 'Love and Hate at the Vatican Library',
      items: [
        {
          kind: 'detail',
          detail: {
            title: 'Tregelles’s Roman Journey: 1845 to 1846',
            groups: [
              {
                title: 'Tregelles’s Scholarly Mission',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Samuel Prideaux Tregelles (1813-1874) was a British Pietist and biblical scholar committed to establishing a more accurate Greek New Testament base text. He was convinced that the original text must be reconstructed from the oldest and most reliable manuscripts. Although Codex Sinaiticus had already been discovered at the time, it had not yet been made public, which made Codex Vaticanus all the more precious.',
                  },
                ],
              },
              {
                title: 'Goals of the Roman Journey',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Main goal: study Codex Vaticanus',
                        detail:
                          'A fourth-century majuscule manuscript written in three columns, as precious as Codex Sinaiticus',
                      },
                      {
                        label: 'Scholarly hopes',
                        detail:
                          'To collate this ancient manuscript in detail and lay the foundation for studying its key passages',
                      },
                      {
                        label: 'Timing',
                        detail: 'Several visits to the Vatican Library during 1845-1846',
                      },
                    ],
                  },
                ],
              },
            ],
          },
        },
        {
          kind: 'detail',
          detail: {
            title: 'The Ban at the Vatican Library',
            groups: [
              {
                title: 'Strict Restriction Policy',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'The Vatican Library enforced extremely strict restrictions on visiting scholars, and was especially cautious about the research activities of Protestant scholars. The policy at the time allowed almost no detailed manuscript study.',
                  },
                ],
              },
              {
                title: 'Tregelles’s Difficult Experience',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'As a Protestant Pietist, Tregelles encountered repeated obstacles at the Catholic Vatican Library:',
                  },
                  {
                    kind: 'list',
                    items: [
                      'Only short viewing periods were allowed each day',
                      'Bringing paper, pens, or any recording tools was strictly forbidden',
                      'Library staff supervised him throughout, limiting his freedom to research',
                      'Repeated requests to extend his research time were refused',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'Extreme Research Methods',
                    paragraphs: [
                      'While suffering from stomach illness, Tregelles used every means available: he observed the manuscript from memory alone, then hurried back to his lodging to record the important textual variants he had found.',
                    ],
                  },
                ],
              },
              {
                title: 'Unexpected Gains',
                blocks: [
                  {
                    kind: 'callout',
                    paragraphs: [
                      'Despite the restrictions, Tregelles still confirmed the importance of Codex Vaticanus through his limited observations and laid a foundation for later scholars. His experience also prompted the library’s policies to open up gradually afterward.',
                    ],
                  },
                ],
              },
            ],
          },
        },
        {
          kind: 'detail',
          detail: {
            title: 'Evaluating Greek Manuscripts: Better or Worse?',
            groups: [
              {
                title: 'Tregelles’s Evaluation Principles',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Tregelles developed a systematic method for evaluating manuscripts, emphasizing that older manuscripts are closer to the original text. He opposed the popular “Majority Text” theory of his day and argued that ancient manuscripts should be given more authority.',
                  },
                ],
              },
              {
                title: 'Comparison of Evaluation Criteria',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: 'Characteristics of a Good Manuscript',
                        items: [
                          'Ancient date (4th-6th century)',
                          'Wide geographic distribution',
                          'High copying quality',
                          'Agreement with other ancient copies',
                        ],
                      },
                      {
                        title: 'Characteristics of a Poor Manuscript',
                        items: [
                          'Later date (Middle Ages)',
                          'Regional bias',
                          'Many copying errors',
                          'Clear signs of editing',
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                title: 'Codex Vaticanus vs. Codex Sinaiticus',
                blocks: [
                  { kind: 'paragraph', text: 'Through comparative study, Tregelles found:' },
                  {
                    kind: 'list',
                    items: [
                      'Both manuscripts belong to the “Alexandrian text-type”',
                      'They differ importantly on key passages',
                      'More ancient manuscripts are needed to determine the best reading',
                      'His work laid the foundation for later “textual criticism”',
                    ],
                  },
                ],
              },
              {
                title: 'Scholarly Influence and Reflection',
                blocks: [
                  {
                    kind: 'callout',
                    paragraphs: [
                      'Tregelles’s method of evaluation deeply influenced later biblical scholars, including Westcott and Hort. His principles remain an important foundation of modern textual criticism.',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'Scholarly Reflection',
                    paragraphs: [
                      'However, Tregelles’s difficult experience also prompts reflection: even the most rigorous comparative criticism cannot be entirely without error when research conditions are limited. Objectivity in scholarship is always a challenge.',
                    ],
                  },
                ],
              },
            ],
          },
        },
      ],
      scholar: 'Samuel Prideaux Tregelles (1813-1874)',
    },
    {
      id: 'collectors',
      title: 'A Collector’s Lifelong Effort',
      items: [
        {
          kind: 'detail',
          detail: {
            title: 'Wettstein’s Scholarly Revolution: 1693-1754',
            groups: [
              {
                title: 'Johann Jakob Wettstein (1693-1754)',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'A Swiss New Testament scholar born into a scholarly family in Basel. Wettstein is known for his vast collection of Greek manuscripts and was called a “manuscript collecting fanatic.” His lifelong work laid a solid foundation for modern New Testament textual criticism.',
                  },
                ],
              },
              {
                title: 'Wettstein’s Greek New Testament (1751-1752)',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Publication',
                        detail: 'Novum Testamentum Graecum (Amsterdam 1751-1752)',
                      },
                      {
                        label: 'Scholarly feature',
                        detail:
                          'The first systematic catalog of manuscripts, assigning each manuscript a unique number',
                      },
                      {
                        label: 'Significance',
                        detail:
                          'Created the foundation of the classification system used in modern manuscript study',
                      },
                    ],
                  },
                ],
              },
              {
                title: 'A Revolutionary Cataloging System',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Wettstein established the first systematic cataloging system for Greek manuscripts, dividing manuscripts into categories and giving them unified numbers. This system became the standard for all later manuscript study.',
                  },
                  {
                    kind: 'callout',
                    title: 'Classification and abbreviation system:',
                    items: [
                      'Majuscule manuscripts: uppercase Latin letters (A, B, C...)',
                      'Minuscule manuscripts: Arabic numerals (1, 2, 3...)',
                      'Lectionaries: lowercase Latin letters (a, b, c...)',
                      'A unified citation format and abbreviation rules',
                    ],
                  },
                ],
              },
            ],
          },
        },
        {
          kind: 'detail',
          detail: {
            title: 'The Development of the “Textus Receptus”',
            groups: [
              {
                title: 'The Concept of the “Textus Receptus”',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Textus Receptus (Latin for “the received text”) refers to the Greek New Testament text widely accepted from the 16th to the 19th century. This tradition was based mainly on later Byzantine manuscripts and began to be questioned only with the discovery of ancient manuscripts in the 19th century.',
                  },
                ],
              },
              {
                title: 'The Historical Place of the Elzevir Edition (1633)',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Publication',
                        detail: 'Novum Testamentum (Leiden 1633) - the Elzevir brothers’ edition',
                      },
                      {
                        label: 'Famous promotional slogan',
                        quote: {
                          text: '“You therefore have the text now received by all, in which we have changed nothing or corrupted nothing.”',
                          source: '(Textum ergo habes, nunc ab omnibus receptum...)',
                        },
                      },
                      {
                        label: 'Establishment and influence of the “Textus Receptus”',
                        detail: 'This edition formally established the term “Textus Receptus”',
                      },
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'A Model of Successful Marketing',
                    paragraphs: [
                      'Through this forceful marketing slogan, the Elzevir brothers successfully established their edition as the “standard” text and influenced Bible translation for the next three centuries.',
                    ],
                  },
                ],
              },
              {
                title: 'Wettstein’s Important Contributions',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Systematic comparison',
                        detail: 'Compared the Textus Receptus in detail with ancient manuscripts',
                      },
                      {
                        label: 'Recording variants',
                        detail: 'Carefully recorded textual differences among manuscripts',
                      },
                      {
                        label: 'Scholarly objectivity',
                        detail:
                          'Presented the evidence without forcibly overturning tradition, letting readers judge for themselves',
                      },
                    ],
                  },
                ],
              },
              {
                title: 'Historical Impact and Legacy',
                blocks: [
                  {
                    kind: 'callout',
                    paragraphs: [
                      'Wettstein’s work provided important source material for later textual critics such as Tischendorf and Tregelles. His cataloging system is still in use today and has become an indispensable tool for modern New Testament textual research.',
                    ],
                  },
                ],
              },
            ],
          },
        },
      ],
      scholar: 'Johann Jakob Wettstein (1693-1754)',
    },
    {
      id: 'printing',
      title: 'A Model of Public Relations and Marketing',
      items: [
        {
          kind: 'detail',
          detail: {
            title: 'Erasmus’s Greek New Testament: The Revolutionary Breakthrough of 1516',
            groups: [
              {
                title: 'Desiderius Erasmus (1466-1536)',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'The Dutch humanist scholar Erasmus was called “the teacher of Europe.” He was not only an outstanding classicist and theologian but also a publisher with a strong commercial instinct. In 1516 he released the first printed Greek New Testament in history, which was both a scholarly achievement and a successful market revolution.',
                  },
                ],
              },
              {
                title: 'Novum Instrumentum (Basel Edition, 1516)',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Publication',
                        detail:
                          'Novum Instrumentum omne, diligenter ab Erasmo Roterodamo recognitum et emendatum (Basel: Froben, 1516)',
                      },
                      {
                        label: 'Scholarly feature',
                        detail:
                          'The first printed Greek New Testament, with a Latin translation facing the text',
                      },
                      {
                        label: 'Revolutionary significance',
                        detail: 'Broke the Roman Catholic Church’s monopoly on the Latin Vulgate',
                      },
                    ],
                  },
                ],
              },
              {
                title: 'Compiled from Minuscule Manuscripts',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Erasmus’s edition relied mainly on minuscule manuscripts from the 12th to the 15th century rather than older majuscule manuscripts. Although this was not the best scholarly choice, these manuscripts were relatively easy to obtain and fitted the commercial considerations of the time.',
                  },
                  {
                    kind: 'callout',
                    title: 'The Technical Innovation of Minuscule Script',
                    paragraphs: [
                      'Minuscule is an improved majuscule writing system developed in the 9th century, combining the clarity of majuscule with the fluency of cursive. This script not only saved parchment space but, more importantly, was fast to write and easy to copy, greatly reducing the cost of producing manuscripts and allowing biblical manuscripts to circulate more widely.',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'Main manuscript sources:',
                    items: [
                      {
                        title: 'GA 1 (Minuscule 1)',
                        lines: [
                          'A tenth-century minuscule manuscript covering most of the New Testament',
                          'Held at Basel University Library - close at hand for Erasmus',
                          'Uses an improved majuscule script, easy to write and convenient to copy',
                        ],
                      },
                      'GA 2 (12th-century minuscule, lacking Revelation)',
                      'GA 2814 (15th-century minuscule, Revelation only)',
                      'Several Byzantine text-type manuscripts available locally in Basel',
                      'Parts back-translated into Greek from the Latin Vulgate',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'A Pragmatic, Sensible Choice',
                    paragraphs: [
                      'Erasmus’s choice of minuscule manuscripts was no accident: they were not only easy to obtain in Basel but, more importantly, in better condition with clear, readable text suited to rapid publication. Compared with ancient but incomplete majuscule manuscripts, minuscule manuscripts offered fuller textual coverage, which was a more ideal choice for the commercial goal of a “complete Bible.”',
                    ],
                  },
                ],
              },
              {
                title: 'A Genius Strategy of Public Relations and Marketing',
                blocks: [
                  {
                    kind: 'callout',
                    title: 'The Market Position of “the First Printed Greek New Testament”',
                    paragraphs: [
                      'Erasmus cleverly positioned his edition as “the first printed Greek New Testament in history.” This forceful marketing slogan gave him the lead in a fiercely competitive publishing market. Even if the scholarly quality was not the best, the market success is beyond doubt.',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'Key Factors in Its Commercial Success',
                    items: [
                      'Timing: the golden age when movable-type printing had matured',
                      'Bilingual edition: Greek and Latin side by side, serving both scholars and the church',
                      'Pricing: far more affordable than hand-copied manuscripts',
                      'Branding: the authority of a humanist scholar’s endorsement',
                    ],
                  },
                ],
              },
            ],
          },
        },
        {
          kind: 'detail',
          detail: {
            title: 'The “First” of Movable-Type Printing: An Enduring Model of Marketing',
            groups: [
              {
                title: 'The Printing Revolution and the Reformation',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'In 1516, just as Gutenberg’s movable-type printing was becoming widespread, Erasmus keenly saw the business opportunity created by this technological revolution. He became the first scholar to successfully print the Greek New Testament commercially, providing an important scholarly tool for the later Reformation.',
                  },
                ],
              },
              {
                title: 'The Marketing Power of Being “First”',
                blocks: [
                  { kind: 'paragraph', text: 'Erasmus’s marketing strategy is exemplary:' },
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: 'Innovative Positioning',
                        items: [
                          '“The first” printed Greek New Testament in history',
                          'Broke the limits of traditional hand-copied manuscripts',
                          'Democratized the spread of knowledge',
                        ],
                      },
                      {
                        title: 'Market Advantages',
                        items: [
                          'Seized the market initiative',
                          'Established brand authority',
                          'Created buzz and attention',
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                title: 'Enduring Historical Influence',
                blocks: [
                  {
                    kind: 'callout',
                    title: 'Major influence on later generations:',
                    items: [
                      'Luther’s German Bible translation used it as its base text',
                      'A Greek reference for the King James Bible',
                      'Laid the foundation of the Textus Receptus',
                      'Inspired later scholars to compete and improve',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'The Balance Between Scholarship and Commerce',
                    paragraphs: [
                      'Although Erasmus’s edition was not scholastically perfect (it relied mainly on later minuscule manuscripts), its commercial success helped popularize biblical scholarship. The case remains a classic lesson in “how to balance scholarly quality with commercial success.”',
                    ],
                  },
                ],
              },
            ],
          },
        },
      ],
      scholar: 'Desiderius Erasmus (1466-1536)',
    },
    {
      id: 'criticism',
      title: 'The Rich Harvest of Critical Scholarship',
      items: [
        {
          kind: 'detail',
          detail: {
            title: 'Westcott and Hort’s Masterwork: The 1881 Cambridge New Testament',
            groups: [
              {
                title: 'A Scholarly Pair: Westcott & Hort',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: 'Brooke Foss Westcott (1825-1901)',
                        items: [
                          'Professor of Divinity at Cambridge University',
                          'Pioneer of New Testament textual criticism',
                          'Later Bishop of Durham',
                        ],
                      },
                      {
                        title: 'Fenton John Anthony Hort (1828-1892)',
                        items: [
                          'Professor of Greek at Cambridge University',
                          'Master of textual criticism theory',
                          'Founder of the genealogical method',
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                title: 'The New Testament in the Original Greek (1881)',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Publication',
                        detail: 'Cambridge: Macmillan and Co., 1881 (2 volumes)',
                      },
                      {
                        label: 'Scholarly feature',
                        detail:
                          'The first systematic use of scientific method to reconstruct the Greek New Testament text',
                      },
                      {
                        label: 'Revolutionary significance',
                        detail:
                          'Thoroughly challenged and overturned the authority of the traditional Textus Receptus',
                      },
                    ],
                  },
                ],
              },
              {
                title: 'Scientific Textual Criticism',
                blocks: [
                  {
                    kind: 'callout',
                    title: 'Innovative research methods:',
                    items: [
                      'Genealogical analysis: tracing manuscript transmission relationships',
                      'Internal and external evidence together: combining content and historical evidence',
                      'Geographic distribution: comparing textual traditions from different regions',
                      'Statistical principles: quantitatively analyzing the frequency of variants',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'Principles of Textual Evaluation',
                    paragraphs: [
                      '“The more difficult reading is preferred” (lectio difficilior potior): scribes tended to simplify or correct difficult readings, so the more difficult or unusual reading is usually closer to the original.',
                    ],
                  },
                ],
              },
            ],
          },
        },
        {
          kind: 'detail',
          detail: {
            title: 'The Fourth-Century Text-Type: “Neutral Text” Theory and the Revised Version',
            groups: [
              {
                title: 'The “Neutral Text” Theory',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Westcott and Hort proposed the epoch-making “Neutral Text” theory, holding that there existed a relatively pure textual form untouched by later editing, preserved mainly in the fourth-century Alexandrian textual tradition. This theory completely changed scholars’ understanding of the history of the New Testament text.',
                  },
                ],
              },
              {
                title: 'The Four Major Text-Types',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: 'Neutral Text',
                        items: [
                          'Representatives: Codex Sinaiticus (ℵ), Codex Vaticanus (B)',
                          'Characteristic: closest to the original text',
                          'Region: Alexandria',
                        ],
                      },
                      {
                        title: 'Alexandrian Text',
                        items: [
                          'Representative: Codex Alexandrinus (A)',
                          'Characteristic: traces of scholarly revision',
                          'Quality: second to the Neutral Text',
                        ],
                      },
                      {
                        title: 'Western Text',
                        items: [
                          'Representative: Codex Bezae (D)',
                          'Characteristic: more paraphrase and expansion',
                          'Region: Rome, Gaul',
                        ],
                      },
                      {
                        title: 'Syrian Text',
                        items: [
                          'Representative: basis of the Textus Receptus',
                          'Characteristic: later editorial integration',
                          'Assessment: farthest from the original',
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                title: 'Influence on the Revised Version',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Revised Version (1881-1885)',
                        detail:
                          'A new Bible revision commissioned by the Church of England, based on the Westcott-Hort text',
                      },
                      {
                        label: 'Major changes',
                        detail:
                          'Abandoned the traditional Textus Receptus and adopted evidence from ancient manuscripts',
                      },
                      {
                        label: 'Far-reaching influence',
                        detail: 'Became the scholarly standard for later modern Bible translations',
                      },
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'Scholarly Controversy and Reflection',
                    paragraphs: [
                      'Westcott-Hort’s theory caused great controversy at the time, especially its challenge to the traditional text. Although modern scholars have revised their concept of the “Neutral Text,” their scientific method and emphasis on ancient manuscripts remain an important foundation of modern textual criticism.',
                    ],
                  },
                ],
              },
            ],
          },
        },
      ],
      scholar: 'Brooke Foss Westcott (1825-1901) & Fenton John Anthony Hort (1828-1892)',
    },
    {
      id: 'union-version',
      title: 'The Fusion of Tradition and Modernity',
      items: [
        {
          kind: 'detail',
          detail: {
            title:
              'The 1890 Shanghai Missionary Conference: A Turning Point for Chinese Bible Translation',
            groups: [
              {
                title: 'Historical Background: A Milestone in Chinese Protestant Missions',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'On 10-24 May 1890, missionaries from various mission societies met in Shanghai for the historic General Conference of the Protestant Missionaries of China. The central question facing the conference was how to provide Chinese churches with a unified, accurate Bible translation that conformed to Chinese expression.',
                  },
                ],
              },
              {
                title: 'Translation Dilemmas Facing the Conference',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Divergence among translations',
                        detail:
                          'Several Chinese translations already existed, including Robert Morrison’s Shentian Shengshu (1823) and Walter Henry Medhurst’s Xin Yizhaoshu, but they differed greatly in theological vocabulary and translation style',
                      },
                      {
                        label: 'The “Term Controversy”',
                        detail:
                          'The most famous was the dispute over “上帝” (Shangdi) versus “神” (Shen), reflecting different denominations’ understandings of theological concepts',
                      },
                      {
                        label: 'The challenge of choosing a base text',
                        detail:
                          'Faced with the Textus Receptus and the evidence of newly discovered ancient manuscripts, how should the most appropriate Greek base text be chosen?',
                      },
                    ],
                  },
                ],
              },
              {
                title: 'Important Resolutions of the Conference',
                blocks: [
                  {
                    kind: 'callout',
                    title: 'Unified translation plan:',
                    items: [
                      'Organize a joint translation committee integrating the resources of the various mission societies',
                      'Set unified translation principles and theological vocabulary standards',
                      'Adopt a “union” approach reconciling different denominational views',
                      'Produce three versions: High Wenli, Easy Wenli, and Mandarin',
                    ],
                  },
                ],
              },
            ],
          },
        },
        {
          kind: 'detail',
          detail: {
            title: 'The Birth of the Chinese Union Version: The 1919 Milestone',
            groups: [
              {
                title: 'Composition and Work of the Translation Committee',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'After nearly thirty years of work, the Chinese Union Version Bible was officially published in 1919. This far-reaching translation was the fruit of close cooperation between Chinese and Western scholars, and its translation process showed careful thought about the choice of Greek base text.',
                  },
                ],
              },
              {
                title: 'International Cooperation in the Translation Team',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: 'Western Scholar Representatives',
                        items: [
                          'Chauncey Goodrich - American Congregational Mission',
                          'Frederick W. Baller - English Baptist Mission',
                          'Henry Blodget - American Congregational Mission',
                        ],
                      },
                      {
                        title: 'Chinese Scholar Representatives',
                        items: [
                          'Liu Tingfang - Professor at Yenching University',
                          'Xu Qian - YMCA of China',
                          'Cheng Jingyi - Chinese church leader',
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                title: 'The Evolution of Base-Text Choices',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Early basis (1890-1900)',
                        detail:
                          'Mainly Scrivener’s Textus Receptus, with reference to Tischendorf’s eighth edition',
                      },
                      {
                        label: 'Mid-period adjustment (1900-1910)',
                        detail:
                          'Incorporated important findings from the Westcott-Hort text, comparing them at key passages',
                      },
                      {
                        label: 'Final version (1910-1919)',
                        detail:
                          'Adopted a compromise: on the basis of the Textus Receptus, accepted important evidence from ancient manuscripts',
                      },
                    ],
                  },
                  {
                    kind: 'callout',
                    title: 'Example: Handling Matt 1:25',
                    paragraphs: [
                      'At Matt 1:25 the Union Version reads “until she bore a son” and adds a marginal note: “Some ancient manuscripts: until she bore her firstborn son.” This shows the translation committee’s attention to ancient manuscript evidence while maintaining respect for the traditional text.',
                    ],
                  },
                ],
              },
            ],
          },
        },
        {
          kind: 'detail',
          detail: {
            title: 'Choosing the Greek Base Text: Balancing Scholarship and Practicality',
            groups: [
              {
                title: 'The Dilemma of Base-Text Selection in Translation',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'The core question facing Chinese Bible translation was how to balance scholarly accuracy with practicality. The 19th and 20th centuries were a time when textual criticism was rising and new manuscript evidence kept emerging, so translators had to make wise choices among different Greek base texts.',
                  },
                ],
              },
              {
                title: 'Factors in Choosing a Base Text',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: 'Scholarly Factors',
                        items: [
                          'How ancient the manuscripts are',
                          'How widely they are geographically distributed',
                          'Agreement of internal and external evidence',
                          'The latest results of textual criticism',
                        ],
                      },
                      {
                        title: 'Cultural Factors',
                        items: [
                          'Chinese expression conventions',
                          'Understanding of Chinese cultural background',
                          'Avoiding Buddhist and Daoist vocabulary',
                          'Integration of Confucian thought',
                        ],
                      },
                      {
                        title: 'Church Factors',
                        items: [
                          'Theological views of different denominations',
                          'Acceptance of the traditional text',
                          'Considerations of pastoral practicality',
                          'How easily congregations understand it',
                        ],
                      },
                      {
                        title: 'Period Factors',
                        items: [
                          'The scholarly standard of the late 19th century',
                          'Available research resources',
                          'The state of international scholarly exchange',
                          'Limitations of printing technology',
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                title: 'The Union Version’s Selection Strategy',
                blocks: [
                  {
                    kind: 'callout',
                    title: 'The wisdom of three criteria:',
                    items: [
                      {
                        title: '1. Conservative and Steady Principle',
                        lines: [
                          'Give priority to the traditional Textus Receptus, ensuring consistency with the Western church',
                        ],
                      },
                      {
                        title: '2. Scholarly Openness Principle',
                        lines: [
                          'Consult ancient manuscript evidence at important variant readings, and give alternative readings in marginal notes',
                        ],
                      },
                      {
                        title: '3. Indigenization Principle',
                        lines: [
                          'Use the rendering best suited to Chinese expression, provided it does not contradict the original text',
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        },
      ],
      scholar: 'Chinese Union Version Translation Committee (1890-1919)',
    },
  ],
  conclusion: {
    heading: 'Reflection and Conclusion: A Bible Hard-Won',
    quote:
      'Col 4:16: After this letter is read among you, have it read also in the church of Laodicea, and see that you also read the letter from Laodicea.',
  },
  back: 'Back to Fruitful Tools',
};

export default en;
