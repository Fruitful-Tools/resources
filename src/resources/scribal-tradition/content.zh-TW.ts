import type { NotesContent } from './content';

const zhTW: NotesContent = {
  subtitle: '課程筆記 | 傳抄與翻譯 系列講座 | 台灣聖經公會',
  author: '蟻安廷',
  date: '2025-08-16',
  dateLabel: '2025年8月16日',
  intro: {
    heading: '從小處開始：《和合本》小字「有古卷⋯⋯」',
    quote: '例：太 1:25「有古卷：等她生了頭胎的兒子」',
  },
  sections: [
    {
      id: 'rediscovery',
      title: '抄本獵人的「再發現」',
      items: [
        { kind: 'bullet', text: '昔中多夫的近東行' },
        {
          kind: 'detail',
          detail: {
            title: '西奈山聖凱薩琳修道院的「發現」：1844、1859年',
            groups: [
              {
                title: 'Tischendorf的發現故事',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Tischendorf 看到有修道士拿羊皮卷燒，在生火取暖。發現那居然是希臘文的舊約聖經。',
                  },
                ],
              },
              {
                title: '西奈抄本詳細資訊',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: '四世紀大楷體手抄本',
                        detail: '(Codex Sinaiticus; GA 01)',
                      },
                      { label: '幾乎保存全本舊約（七十士譯本）及新約' },
                      {
                        label: '現藏於',
                        detail: '大英圖書館、萊比錫、聖彼得堡、聖凱薩琳修道院',
                      },
                    ],
                    credit: '© The British Library Board',
                  },
                  {
                    kind: 'callout',
                    title: '數位化筆記：',
                    paragraphs: [
                      '很幸運的現在所有的內容都數位化了，透過國際合作的 Codex Sinaiticus Project，整個手稿已完全數位化並向全球開放。在這裡看得見：',
                    ],
                    link: {
                      label: 'codexsinaiticus.org',
                      href: 'https://www.codexsinaiticus.org/en/',
                    },
                  },
                ],
              },
              {
                title: '學者的質疑',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '後來研究學者懷疑這個故事的合理性，畢竟該修道院是一個很有傳統，重視抄本的地方。修道士們對手稿的保護非常重視，將珍貴手稿用於生火的情節似乎不太可能發生。',
                  },
                  {
                    kind: 'paragraph',
                    text: '事實是他把這些抄本帶回了德國，學者們也懷疑不知道當時是否有用一個合法的管道取得抄本。修道院官方認為西奈抄本是被盜取的，並在墻上掛有Tischendorf的借據。',
                  },
                  {
                    kind: 'paragraph',
                    text: '雖然後來發現1868年的贈予契約證明了合法性，但Tischendorf於1859年取走抄本時，修道院並沒有大主教，贈予的合法性仍存疑。還是真如故事所說？這個謎團至今仍有爭議。',
                  },
                ],
              },
            ],
          },
        },
        { kind: 'bullet', text: '十九世紀的研究大突破：古抄本的解析與尋覓' },
      ],
      scholar: 'Constantin von Tischendorf (1815-1874)',
    },
    {
      id: 'vatican',
      title: '梵蒂岡圖書館的愛恨情仇',
      items: [
        {
          kind: 'detail',
          detail: {
            title: '崔家磊的羅馬行：1845 至 1846 年',
            groups: [
              {
                title: 'Tregelles的學術使命',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Samuel Prideaux Tregelles (1813-1874) 是英國敬虔主義教徒，也是聖經學者，致力於建立更準確的希臘文新約聖經底本。他深信必須回到最古老、最可靠的手稿來重建原始經文。當時西奈抄本雖已發現，但尚未公開，使得梵蒂岡抄本更顯珍貴。',
                  },
                ],
              },
              {
                title: '羅馬之旅的目標',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: '主要目標：研究梵蒂岡抄本',
                        detail: '四世紀大楷體手稿，三列抄寫格式，與西奈抄本同樣珍貴',
                      },
                      {
                        label: '學術期望',
                        detail: '希望能詳細校對這份古老手稿，為其關鍵經文研究提供基礎',
                      },
                      {
                        label: '時間安排',
                        detail: '1845-1846年間多次造訪梵蒂岡圖書館',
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
            title: '梵蒂岡圖書館的禁令',
            groups: [
              {
                title: '嚴格的限制政策',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '梵蒂岡圖書館對外來學者實施極為嚴格的限制，特別是對新教學者的研究活動格外謹慎。當時的政策幾乎不允許詳細的抄本研究。',
                  },
                ],
              },
              {
                title: 'Tregelles的艱難經歷',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '作為新教敬虔主義教徒，Tregelles 在天主教梵蒂岡圖書館遭遇層層攔阻：',
                  },
                  {
                    kind: 'list',
                    items: [
                      '每日僅允許短時間閱覽',
                      '嚴禁攜帶紙筆或任何記錄工具',
                      '館員全程監督，限制研究自由',
                      '多次申請延長研究時間遭拒絕',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '極限研究法',
                    paragraphs: [
                      '在胃病的陪同下，Tregelles 使用了各樣手段，僅憑記憶觀察抄本內容，然後趕快回到旅館將發現的重要異文變體記錄下來。',
                    ],
                  },
                ],
              },
              {
                title: '意外的收穫',
                blocks: [
                  {
                    kind: 'callout',
                    paragraphs: [
                      '儘管受到限制，Tregelles 仍然透過有限的觀察，確認了梵蒂岡抄本的重要性，並為後來學者的研究奠定了基礎。他的經歷也促使後來圖書館政策的逐步開放。',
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
            title: '希臘文抄本評估標準：熟優熟劣？',
            groups: [
              {
                title: 'Tregelles的評估原則',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Tregelles 發展出系統性的手稿評估方法，強調年代越古老的手稿越接近原始經文。他反對當時流行的「多數文本」理論，主張應該重視古老手稿的權威性。',
                  },
                ],
              },
              {
                title: '評估標準對比',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: '優質手稿特徵',
                        items: [
                          '年代古老（4-6世紀）',
                          '地理分布廣泛',
                          '抄寫品質高',
                          '與其他古本一致',
                        ],
                      },
                      {
                        title: '較差手稿特徵',
                        items: ['年代較晚（中世紀）', '地區性偏見', '抄寫錯誤多', '明顯的編輯痕跡'],
                      },
                    ],
                  },
                ],
              },
              {
                title: '梵蒂岡抄本 vs 西奈抄本',
                blocks: [
                  { kind: 'paragraph', text: 'Tregelles 通過對比研究發現：' },
                  {
                    kind: 'list',
                    items: [
                      '兩抄本都屬於「亞歷山大里亞文本型」',
                      '在關鍵經文上存在重要差異',
                      '需要更多古抄本來確定最佳讀法',
                      '奠定了後來「批判經文學」的基礎',
                    ],
                  },
                ],
              },
              {
                title: '學術影響與反思',
                blocks: [
                  {
                    kind: 'callout',
                    paragraphs: [
                      'Tregelles 的評估方法深深影響了後來的聖經學者，包括 Westcott 和 Hort。他的原則至今仍是現代經文批判學的重要基礎。',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '學術反思',
                    paragraphs: [
                      '然而，Tregelles 的艱難經歷也讓我們反思：即使是最嚴謹的鑒別學比較，在面對研究條件的限制時，也不會完全無誤。學術研究的客觀性永遠存在挑戰。',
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
      title: '搜集狂的畢生努力',
      items: [
        {
          kind: 'detail',
          detail: {
            title: '韋特斯坦的學術革命：1693-1754年',
            groups: [
              {
                title: 'Johann Jakob Wettstein (1693-1754)',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '瑞士新約學者，生於巴塞爾的學術世家。Wettstein以其龐大的希臘文抄本蒐集工作聞名，被譽為「抄本搜集狂」。他的畢生努力為現代新約經文批判學奠定了堅實的基礎。',
                  },
                ],
              },
              {
                title: '韋氏新約希臘文聖經 (1751-1752)',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: '出版資訊',
                        detail: 'Novum Testamentum Graecum (Amsterdam 1751-1752)',
                      },
                      {
                        label: '學術特色',
                        detail: '首次建立系統性的抄本編目，為每個抄本分配獨特編號',
                      },
                      {
                        label: '重要性',
                        detail: '創建了現代抄本研究的分類系統基礎',
                      },
                    ],
                  },
                ],
              },
              {
                title: '革命性的編目系統',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Wettstein 建立了第一個系統性的希臘文抄本編目系統，將抄本分為不同類別並給予統一編號。這個系統成為後來所有抄本研究的標準。',
                  },
                  {
                    kind: 'callout',
                    title: '分類與縮寫系統：',
                    items: [
                      '大楷體抄本：使用大寫拉丁字母 (A, B, C...)',
                      '小楷體抄本：使用阿拉伯數字 (1, 2, 3...)',
                      '經課集：使用小寫拉丁字母 (a, b, c...)',
                      '統一的引用格式與縮寫規則',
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
            title: '「公認經文」(Textus Receptus) 的發展',
            groups: [
              {
                title: '「公認經文」的概念',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Textus Receptus（拉丁文，意為「受公認的經文」）是指從16到19世紀廣泛被接受的希臘文新約經文版本。這個傳統主要建基於較晚期的拜占庭手稿，直到19世紀古抄本的發現才開始受到質疑。',
                  },
                ],
              },
              {
                title: 'Elzevir版本的歷史地位 (1633年)',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: '出版資訊',
                        detail: 'Novum Testamentum (Leiden 1633) - Elzevir兄弟版',
                      },
                      {
                        label: '著名的推廣口號',
                        quote: {
                          text: '「這部經文為今日所公認接受，其中無一處我們更動或算改。」',
                          source: '(Textum ergo habes, nunc ab omnibus receptum...)',
                        },
                      },
                      {
                        label: '「公認經文」的英定與影響',
                        detail: '此版本正式確立了「Textus Receptus」這個專有名詞',
                      },
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '市場行銷的成功典範',
                    paragraphs: [
                      'Elzevir兄弟透過這句強而有力的行銷口號，成功地將他們的版本建立為「標準」經文，影響了之後三個世紀的聖經翻譯工作。',
                    ],
                  },
                ],
              },
              {
                title: 'Wettstein的重要貢獻',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: '系統性比較',
                        detail: '將Textus Receptus與古代抄本進行詳細對比',
                      },
                      {
                        label: '異文記錄',
                        detail: '詳細記錄不同抄本間的文本差異',
                      },
                      {
                        label: '學術客觀性',
                        detail: '提供證據而不強行推翻傳統，讓讀者自行判斷',
                      },
                    ],
                  },
                ],
              },
              {
                title: '歷史影響與遺產',
                blocks: [
                  {
                    kind: 'callout',
                    paragraphs: [
                      'Wettstein的工作為後來的經文批判學者（如Tischendorf、Tregelles等）提供了重要的基礎資料。他的編目系統至今仍在使用，成為現代新約經文研究不可或缺的工具。',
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
      title: '公關行銷的最佳典範',
      items: [
        {
          kind: 'detail',
          detail: {
            title: '伊拉斯姆的新約希臘文聖經：1516年的革命性突破',
            groups: [
              {
                title: 'Desiderius Erasmus (1466-1536)',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '荷蘭人文主義學者伊拉斯姆，被譽為「歐洲的導師」。他不僅是傑出的古典學者和神學家，更是極具商業頭腦的出版家。1516年，他推出了歷史上第一部印刷版的新約希臘文聖經，這不僅是學術成就，更是一場成功的市場革命。',
                  },
                ],
              },
              {
                title: 'Novum Instrumentum (1516年巴塞爾版)',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: '出版資訊',
                        detail:
                          'Novum Instrumentum omne, diligenter ab Erasmo Roterodamo recognitum et emendatum (Basel: Froben, 1516)',
                      },
                      {
                        label: '學術特色',
                        detail: '首部印刷版新約希臘文聖經，對頁附拉丁文翻譯',
                      },
                      {
                        label: '革命意義',
                        detail: '打破天主教會對拉丁文武加大譯本的壟斷地位',
                      },
                    ],
                  },
                ],
              },
              {
                title: '依據小楷體抄本編纂',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '伊拉斯姆的版本主要依據12-15世紀的小楷體（minuscule）抄本，而非更古老的大楷體抄本。雖然這在學術上並非最佳選擇，但這些抄本相對容易取得，也符合當時的商業考量。',
                  },
                  {
                    kind: 'callout',
                    title: '小楷體的技術革新',
                    paragraphs: [
                      '小楷體（minuscule）是9世紀發展的改良大楷體書寫系統，結合了大楷體的清晰度與草書的流暢性。這種書寫方式不僅節省羊皮紙空間，更重要的是書寫速度快、抄寫容易，大大降低了抄本製作成本，使得聖經手稿能夠更廣泛地流傳。',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '主要依據抄本：',
                    items: [
                      {
                        title: 'GA 1 (小楷體抄本1號)',
                        lines: [
                          '十世紀小楷體手抄本，篇幅涵蓋絕大部分的新約',
                          '現藏於巴塞爾大學圖書館 - 伊拉斯姆可就近取得',
                          '採用改良大楷體，書寫容易，方便抄寫',
                        ],
                      },
                      'GA 2 (12世紀小楷體抄本，缺啟示錄)',
                      'GA 2814 (15世紀小楷體抄本，僅啟示錄)',
                      '數份巴塞爾當地可取得的拜占庭文本型抄本',
                      '部分依據拉丁文武加大譯本回譯希臘文',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '實用主義的明智選擇',
                    paragraphs: [
                      '伊拉斯姆選擇小楷體抄本並非偶然：它們不僅在巴塞爾容易取得，更重要的是這些抄本保存狀況較好、文字清晰易讀，適合快速的出版工作。相較於古老但殘缺不全的大楷體抄本，小楷體抄本提供了更完整的經文覆蓋，這對於追求「完整聖經」的商業目標而言是更理想的選擇。',
                    ],
                  },
                ],
              },
              {
                title: '公關行銷的天才策略',
                blocks: [
                  {
                    kind: 'callout',
                    title: '「第一本印刷版希臘文新約」的市場定位',
                    paragraphs: [
                      '伊拉斯姆巧妙地將自己的版本定位為「史上第一本印刷版希臘文新約聖經」，這個強而有力的行銷口號讓他在競爭激烈的出版市場中佔得先機，即使學術品質並非最佳，但市場成功無可置疑。',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '商業成功的關鍵因素',
                    items: [
                      '把握時機：活版印刷技術成熟的黃金時期',
                      '雙語版本：希臘文與拉丁文對照，兼顧學者與教會需求',
                      '價格策略：相較手抄本更加經濟實惠',
                      '品牌包裝：人文主義學者的權威背書',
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
            title: '活版印刷術的「第一本」：市場行銷的永恆典範',
            groups: [
              {
                title: '印刷革命與宗教改革',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '1516年，正值古騰堡活版印刷術普及的關鍵時期。伊拉斯姆敏銳地察覺到這個技術革命帶來的商機，成為第一個成功將希臘文新約聖經商業化印刷的學者，為後來的宗教改革提供了重要的學術工具。',
                  },
                ],
              },
              {
                title: '「第一本」的行銷威力',
                blocks: [
                  { kind: 'paragraph', text: '伊拉斯姆的行銷策略堪稱典範：' },
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: '創新定位',
                        items: [
                          '「史上第一本」印刷版希臘文新約',
                          '突破傳統手抄本限制',
                          '民主化的知識傳播',
                        ],
                      },
                      {
                        title: '市場優勢',
                        items: ['搶佔市場先機', '建立品牌權威', '創造話題熱度'],
                      },
                    ],
                  },
                ],
              },
              {
                title: '深遠的歷史影響',
                blocks: [
                  {
                    kind: 'callout',
                    title: '對後世的重大影響：',
                    items: [
                      '路德的德語聖經翻譯以此為底本',
                      '英王欽定本聖經的希臘文參考',
                      '奠定Textus Receptus的基礎',
                      '啟發後續學者的競爭與改進',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '學術vs商業的平衡',
                    paragraphs: [
                      '雖然伊拉斯姆的版本在學術上並非最完美（主要依據較晚的小楷體抄本），但其商業成功促進了聖經學術研究的普及化，這個案例至今仍是「如何在學術品質與商業成功間取得平衡」的經典教材。',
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
      title: '批判學術的豐碩成果',
      items: [
        {
          kind: 'detail',
          detail: {
            title: '威斯科特與霍特集大成之作：1881年劍橋版新約聖經',
            groups: [
              {
                title: '學術雙璧：Westcott & Hort',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: 'Brooke Foss Westcott (1825-1901)',
                        items: ['劍橋大學神學教授', '新約經文批判學先驅', '後任達勒姆主教'],
                      },
                      {
                        title: 'Fenton John Anthony Hort (1828-1892)',
                        items: ['劍橋大學希臘語教授', '經文批判理論大師', '系譜學方法創建者'],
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
                        label: '出版資訊',
                        detail: 'Cambridge: Macmillan and Co., 1881 (2 volumes)',
                      },
                      {
                        label: '學術特色',
                        detail: '首次系統性運用科學方法建構希臘文新約經文',
                      },
                      {
                        label: '革命意義',
                        detail: '徹底挑戰並推翻了傳統Textus Receptus的權威地位',
                      },
                    ],
                  },
                ],
              },
              {
                title: '科學化的經文批判方法',
                blocks: [
                  {
                    kind: 'callout',
                    title: '創新的研究方法：',
                    items: [
                      '系譜學分析：追溯手稿傳承關係',
                      '內證與外證並重：內容與歷史證據結合',
                      '地理分布考量：不同地區文本傳統比較',
                      '統計學原則：量化分析異文出現頻率',
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '經文評估原則',
                    paragraphs: [
                      '「較難讀法優先」（lectio difficilior potior）：抄寫員傾向於簡化或修正困難的讀法，因此較困難或不尋常的讀法通常更接近原文。',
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
            title: '公元四世紀的經文型態：「中性經文」理論與《英國修訂譯本》',
            groups: [
              {
                title: '「中性經文」(Neutral Text) 理論',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: 'Westcott與Hort提出了劃時代的「中性經文」理論，認為存在一個相對純淨、未受後期編輯影響的經文型態，主要保存在4世紀的亞歷山大里亞文本傳統中。這個理論徹底改變了學者對新約經文歷史的理解。',
                  },
                ],
              },
              {
                title: '四大文本型態分類',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: '中性經文 (Neutral)',
                        items: [
                          '代表：西奈抄本(ℵ)、梵蒂岡抄本(B)',
                          '特色：最接近原始經文',
                          '地區：亞歷山大里亞',
                        ],
                      },
                      {
                        title: '亞歷山大文本 (Alexandrian)',
                        items: [
                          '代表：亞歷山大抄本(A)',
                          '特色：學者修訂痕跡',
                          '品質：次於中性經文',
                        ],
                      },
                      {
                        title: '西方文本 (Western)',
                        items: ['代表：貝札抄本(D)', '特色：意譯與擴充較多', '地區：羅馬、高盧'],
                      },
                      {
                        title: '敘利亞文本 (Syrian)',
                        items: [
                          '代表：Textus Receptus基礎',
                          '特色：後期編輯整合',
                          '評價：最遠離原文',
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                title: '對《英國修訂譯本》的影響',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: 'Revised Version (1881-1885)',
                        detail: '英國教會委託修訂的新版聖經，以Westcott-Hort經文為基礎',
                      },
                      {
                        label: '重大改變',
                        detail: '放棄傳統Textus Receptus，採納古代手稿證據',
                      },
                      {
                        label: '深遠影響',
                        detail: '成為後續現代聖經譯本的學術標準',
                      },
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '學術爭議與反思',
                    paragraphs: [
                      'Westcott-Hort的理論在當時引起巨大爭議，特別是對傳統經文的挑戰。雖然現代學者對其「中性經文」概念有所修正，但其科學化的研究方法和對古代手稿的重視，仍是現代經文批判學的重要基礎。',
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
      title: '傳統與現代的融合',
      items: [
        {
          kind: 'detail',
          detail: {
            title: '1890年上海在華傳教士大會：中文聖經翻譯的轉捩點',
            groups: [
              {
                title: '歷史背景：中國基督教傳教工作的里程碑',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '1890年5月10-24日，來自各差會的傳教士在上海召開了具有歷史意義的「在華傳教士大會」(General Conference of the Protestant Missionaries of China)。這次大會面對的核心問題是：如何為中國教會提供一部統一、準確、且符合中文表達習慣的聖經譯本。',
                  },
                ],
              },
              {
                title: '大會面臨的翻譯困境',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: '譯本分歧問題',
                        detail:
                          '當時已有馬禮遜《神天聖書》(1823)、麥都思《新遺詔書》等多個中文譯本，但在神學詞彙、翻譯風格上存在重大分歧',
                      },
                      {
                        label: '「譯名之爭」',
                        detail:
                          '最著名的是「上帝」vs「神」之爭，反映出不同宗派對神學概念的理解差異',
                      },
                      {
                        label: '底本選擇的挑戰',
                        detail:
                          '面對Textus Receptus與新發現古抄本的證據，如何選擇最適當的希臘文底本？',
                      },
                    ],
                  },
                ],
              },
              {
                title: '大會的重要決議',
                blocks: [
                  {
                    kind: 'callout',
                    title: '統一翻譯計劃：',
                    items: [
                      '組織聯合翻譯委員會，整合各差會資源',
                      '制定統一的翻譯原則與神學詞彙標準',
                      '採用「和合」方式，調和不同宗派觀點',
                      '分為深文理、淺文理、官話三個版本',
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
            title: '中文和合本的誕生：1919年的里程碑',
            groups: [
              {
                title: '翻譯委員會的組成與工作',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '經過近三十年的努力，1919年中文《和合本》聖經正式出版。這部影響深遠的譯本是中外學者通力合作的結晶，其翻譯過程展現了當時對希臘文底本選擇的深思熟慮。',
                  },
                ],
              },
              {
                title: '翻譯團隊的國際合作',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: '西方學者代表',
                        items: [
                          '富善 (Chauncey Goodrich) - 美國公理會',
                          '鮑康寧 (Frederick W. Baller) - 英國浸信會',
                          '白漢理 (Henry Blodget) - 美國公理會',
                        ],
                      },
                      {
                        title: '中國學者代表',
                        items: [
                          '劉廷芳 - 燕京大學教授',
                          '徐謙 - 中華基督教青年會',
                          '誠靜怡 - 華人教會領袖',
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                title: '底本選擇的演進歷程',
                blocks: [
                  {
                    kind: 'facts',
                    items: [
                      {
                        label: '初期依據 (1890-1900)',
                        detail: '以Scrivener版Textus Receptus為主要底本，參考Tischendorf第八版',
                      },
                      {
                        label: '中期調整 (1900-1910)',
                        detail: '加入Westcott-Hort經文的重要發現，在關鍵經文處進行比較',
                      },
                      {
                        label: '最終版本 (1910-1919)',
                        detail: '採用折衷方案，在Textus Receptus基礎上，採納古抄本的重要證據',
                      },
                    ],
                  },
                  {
                    kind: 'callout',
                    title: '實例：太1:25的處理',
                    paragraphs: [
                      '和合本在太1:25採用「等她生了兒子」，並在小註標明「有古卷：等她生了頭胎的兒子」。這展現了翻譯委員會對古抄本證據的重視，同時保持對傳統經文的尊重。',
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
            title: '希臘文底本的抉擇與取捨：學術與實用的平衡',
            groups: [
              {
                title: '翻譯中的底本選擇困境',
                blocks: [
                  {
                    kind: 'paragraph',
                    text: '中文聖經翻譯面臨的核心問題是：如何在學術準確性與實用性之間取得平衡？19-20世紀正值經文批判學興起，新的手稿證據不斷湧現，翻譯者必須在不同的希臘文底本間做出明智的選擇。',
                  },
                ],
              },
              {
                title: '底本選擇的考量因素',
                blocks: [
                  {
                    kind: 'cards',
                    items: [
                      {
                        title: '學術因素',
                        items: [
                          '手稿年代的古老程度',
                          '地理分布的廣泛性',
                          '內證與外證的一致性',
                          '經文批判學的最新成果',
                        ],
                      },
                      {
                        title: '文化因素',
                        items: [
                          '中文表達習慣',
                          '中國文化背景理解',
                          '佛道教詞彙的避免',
                          '儒家思想的融合',
                        ],
                      },
                      {
                        title: '教會因素',
                        items: [
                          '不同宗派的神學觀點',
                          '傳統經文的接受度',
                          '牧會實用性的考量',
                          '會眾理解的容易程度',
                        ],
                      },
                      {
                        title: '時代因素',
                        items: [
                          '19世紀末的學術水準',
                          '可獲得的研究資源',
                          '國際學術交流狀況',
                          '印刷技術的限制',
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                title: '和合本的選擇策略',
                blocks: [
                  {
                    kind: 'callout',
                    title: '三重標準的智慧：',
                    items: [
                      {
                        title: '1. 保守穩健原則',
                        lines: ['優先採用傳統Textus Receptus，確保與西方教會的一致性'],
                      },
                      {
                        title: '2. 學術開放原則',
                        lines: ['重要異文處參考古抄本證據，在小字註中提供替代讀法'],
                      },
                      {
                        title: '3. 中國化原則',
                        lines: ['在不違背原文的前提下，採用最適合中文表達的譯法'],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        },
      ],
      scholar: '中文和合本翻譯委員會 (1890-1919)',
    },
  ],
  conclusion: {
    heading: '反思與結語：得來不易的聖經',
    quote: '西 4:16：你們念了這書信，便交給老底嘉的教會，叫他們也念；你們也要念從老底嘉來的書信。',
  },
  back: '返回多果數位',
};

export default zhTW;
