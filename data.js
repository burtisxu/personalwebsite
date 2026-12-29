/* ─────────────────────────────────────────────
   data.js
   Shared data layer for Haolun Xu's academic site
   ───────────────────────────────────────────── */

(function () {

  "use strict";

  /*
   * IMPORTANT:
   * Increment DATA_VERSION whenever the public
   * data structure changes substantially.
   *
   * v6 adds the downloadable CV.
   * v7 adds optional notes to individual Working Papers
   * and Work in Progress projects.
   */
  const DATA_VERSION = "v7";
  const STORAGE_KEY = "siteData_" + DATA_VERSION;


  /* =========================================================
     Default public content
     ========================================================= */

  var DEFAULTS = {

    /* =======================================================
       Personal
       ======================================================= */

    personal: {

      name: "Haolun Xu",

      title: "PhD Student in Economic History",

      bio:
        "My research combines development economics and economic history. I study how migration, culture, and historical shocks shape regional development, firm performance, and individual behavior over the long run.",

      avatar: "photo.jpg"

    },


    /* =======================================================
       Research Interests
       ======================================================= */

    research: [

      {
        id: 1,

        title:
          "Culture & Long-Run Development",

        description:
          "How culture and historical exposure shape economic behavior and regional performance."
      },

      {
        id: 2,

        title:
          "Migration & Regional Development",

        description:
          "How population reallocation affects labor markets, firms, and regional economic development."
      },

      {
        id: 3,

        title:
          "Economic History & Behavior",

        description:
          "The long-run effects of historical shocks on individual behavior and social outcomes."
      }

    ],


    /* =======================================================
       PhD Dissertation / 博士毕业论文

       在下面集中填写；空字符串会显示占位或自动隐藏。
       topic: 研究主题；summary: 可选简介（留空不显示）。
       status: 自定义总体状态。
       milestones: 可修改阶段名称；每个阶段的 status 可填：
         "done"    = 已完成
         "current" = 正在进行
         "pending" = 未完成
         ""        = 暂未填写（不会推断其他阶段已完成）
       latestUpdate: 最近进展；updated: 更新日期（如 2026-11）。
       link: 论文链接或 PDF 相对路径；留空则不显示按钮。
       chapters: 可选章节列表，将 [] 改为例如：
         [
           { title: "章节标题", status: "进行中", link: "" }
         ]
       可继续添加章节；空标题不会显示。

       This is an additive field. Keep the v7 storage key so
       existing saved information remains available.
       ======================================================= */

    dissertation: {

      topic: "",

      summary: "",

      status: "Data collection",

      milestones: [
        { label: "Topic", status: "done" },
        { label: "Data", status: "current" },
        { label: "Analysis", status: "pending" },
        { label: "Writing", status: "pending" },
        { label: "Defense", status: "pending" }
      ],

      latestUpdate: "",

      updated: "",

      link: "",

      chapters: [],

papers: [
  {
    title: "Paper 1",
    progress: {
      topic: "done",
      data: "done",
      analysis: "current",
      writing: "pending",
      complete: "pending"
    }
  }
]

    },


    /* =======================================================
       Working Papers

       Author structure:

       {
         name: "Author Name",
         url: "https://homepage.com/",
         self: false
       }

       For yourself:

       {
         name: "H.X.",
         self: true
       }

       If url is empty, the author is rendered as plain text.

       Notes structure:

       notes: [
         "First note.",
         "Second note."
       ]

       If there are no notes:

       notes: []

       Notes are intentionally untyped. Each element is simply
       a piece of text associated with the individual paper.
       ======================================================= */

    workingPapers: [

  {
    id: 1,

    title: "Information Environments and Long-Run Social Outcomes",

    authors: [
      {
        name: "With S.S.",
        url: "http://econ.ruc.edu.cn/jszy/38e856abc20543fe9cf22f0699aaf73a.htm"
      }
    ],

    year: "2026",

    abstract: "",

    ssrn: "",

    fullText: "",

    link: "",

    notes: ["Draft coming soon."]
  },

  {
    id: 2,

    title: "Family Structure and Economic Behavior",

    authors: [
      {
        name: "With C.C.",
        url: "https://chenxuanchen-econ.github.io/research.html"
      }
    ],

    year: "2026",

    abstract: "",

    ssrn: "",

    fullText: "",

    link: "",

    notes: [
      "Draft coming soon.",
      "Presented at the 25th China Economics Annual Conference."
    ]
  },

  {
    id: 3,

    title: "Female Migration and Productivity: Evidence from School Consolidation in China",

    authors: [
      {
        name: "With C.C.",
        url: "https://chenxuanchen-econ.github.io/research.html"
      }
    ],

    year: "2025",

    abstract: "",

    ssrn: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7864978",

    fullText: "",

    link: "",

    notes: [
      "Presented at the 6th CCER–NCER Symposium on the Chinese Economy, the 2026 China Young Economists Forum, the 25th China Economics Annual Conference, and the 12th International Workshop on Regional, Urban, and Spatial Economics.",
      "Presented as a poster at the 2026 PHBS–IER Conference, and the 2026 CUHK Summer School of Asia in the Global Economy."
    ]
  },

  {
    id: 4,

    title: "Intergenerational Educational Mobility",

    authors: [
      {
        name: "With W.F.",
        url: ""
      },
      {
        name: "G.L.",
        url: ""
      },
      {
        name: "M.L.",
        url: ""
      },
      {
        name: "Y.S.",
        url: ""
      },
      {
        name: "Y.X.",
        url: ""
      },
      {
        name: "J.W.",
        url: ""
      }
    ],

    year: "2025",

    abstract: "",

    ssrn: "",

    fullText: "",

    link: "",

    notes: []
  }

],


    /* =======================================================
       Publications
       ======================================================= */

    publications: [

      {
        id: 1,

        title:
          "How do health shocks affect household energy poverty?",

        authors: [

          {
            name: "Fan, W.",
            url: ""
          },

          {
            name: "Xu, H.",
            self: true
          },

          {
            name: "Cheng, S.",
            url: ""
          },

          {
            name: "Yang, F.",
            url: ""
          }

        ],

        journal:
          "Energy Economics",

        year:
          "2025",

        link:
          "https://doi.org/10.1016/j.eneco.2025.108884",

        abstract: "",

        ssrn: "",

        fullText: ""
      },


      {
        id: 2,

        title:
          "Global intercountry croplands' greenhouse gas emissions differences and their potential drivers from economic levels perspective",

        authors: [

          {
            name: "Gao, M.",
            url: ""
          },

          {
            name: "Xu, H.",
            self: true
          },

          {
            name: "Ma, M.",
            url: ""
          },

          {
            name: "Gao, G.",
            url: ""
          },

          {
            name: "Chen, X.",
            url: ""
          },

          {
            name: "Chen, J.",
            url: ""
          },

          {
            name: "Liu, X.",
            url: ""
          },

          {
            name: "Qi, L.",
            url: ""
          }

        ],

        journal:
          "Ecological Indicators",

        year:
          "2024",

        link:
          "https://doi.org/10.1016/j.ecolind.2024.112635",

        abstract: "",

        ssrn: "",

        fullText: ""
      }

    ],


    /* =======================================================
       Work in Progress

       Only coauthors are listed here because the website
       already makes clear that these are Haolun Xu's projects.

       Notes structure:

       notes: [
         "First note.",
         "Second note."
       ]

       If there are no notes:

       notes: []

       Notes are intentionally untyped. Each element is simply
       a piece of text associated with the individual project.
       ======================================================= */

    workInProgress: [

      {
        id: 1,

        title:
          "Innovation Characteristics of Enterprises",

        description: "",

        status:
          "In Progress",

        coauthors: [

          {
            name: "S.S. (RUC)",
            url: "http://econ.ruc.edu.cn/jszy/38e856abc20543fe9cf22f0699aaf73a.htm"
          }

        ],

        notes: []
      },


      {
        id: 2,

        title:
          "Crime",

        description: "",

        status:
          "In Progress",

        coauthors: [

          {
            name: "S.S. (RUC)",
            url: "http://econ.ruc.edu.cn/jszy/38e856abc20543fe9cf22f0699aaf73a.htm"
          },

          {
            name: "C.Y. (RUC)",
            url: ""
          }

        ],

        notes: []
      },


      {
        id: 3,

        title:
          "China's Economic Structural Transformation",

        description: "",

        status:
          "In Progress",

        coauthors: [],

        notes: []
      },


      {
        id: 4,

        title:
          "Knowledge",

        description: "",

        status:
          "In Progress",

        coauthors: [],

        notes: []
      },


      {
        id: 5,

        title:
          "Unintended Outcome of Public Policy",

        description: "",

        status:
          "In Progress",

        coauthors: [

          {
            name: "C.C. (PKU)",
            url: "https://chenxuanchen-econ.github.io/research.html"
          },

          {
            name: "S.F. (UCSD)",
            url: "https://fansiyuan.weebly.com"
          }

        ],

        notes: []
      },


      {
        id: 6,

        title:
          "Law and Economics",

        description: "",

        status:
          "In Progress",

        coauthors: [],

        notes: []
      }

       

    ],


    /* =======================================================
       Research Projects
       ======================================================= */

    researchProjects: [

      {
        id: 1,

        title:
          "Empowering Rural Revitalization through County-Level Converged Media in the Internet Era: Mechanism Evolution, Governance Effectiveness, and Practical Pathways",

        funder:
          "Renmin University of China “Qiushi Academic–Dongliang” Brand Research Project",

        year:
          "2026",

        projectNo:
          "RUC26QSDL097",

        role:
          "Key Participant"

      },


      {
        id: 2,

        title:
          "Theoretical Framework and Implementation Pathways for Coordinating New Industrialization, New Urbanization, and Comprehensive Rural Revitalization",

        funder:
          "National Social Science Fund of China, Major Special Project",

        year:
          "2025",

        projectNo:
          "24ZDA046",

        role:
          "Participant"
      },


      {
        id: 3,

        title:
          "Satellite Remote Sensing for Advancing China’s Dual-Carbon Goals: Data Measurement, Spatiotemporal Differentiation, and Evolution Pathways",

        funder:
          "Humanities and Social Sciences Research Project, Ministry of Education of China",

        year:
          "2022",

        projectNo:
          "22YJC790025",

        role:
          "Participant"

      }

    ],


    /* =======================================================
       Honors & Awards
       Displayed together by year on the Activities page.
       ======================================================= */

    honorsAwards: [

      {
        id: 1,
        title: "Outstanding University Graduate of Sichuan Province",
        institution: "",
        year: "2025",
        url: "",
        notes: []
      },

      {
        id: 2,
        title: "Outstanding Undergraduate Thesis",
        institution: "Southwestern University of Finance and Economics",
        year: "2025",
        url: "",
        notes: []
      },

      {
        id: 3,
        title: "University-Level Outstanding Undergraduate Graduate Award",
        titleZh: "西南财经大学校级优秀本科毕业生",
        institution: "Southwestern University of Finance and Economics",
        year: "2025",
        url: "",
        notes: []
      },

      {
        id: 4,
        title: "Research and Innovation Scholarship",
        titleZh: "西南财经大学科研科创奖学金",
        institution: "Southwestern University of Finance and Economics",
        year: "2025",
        url: "",
        notes: []
      },

      {
        id: 5,
        title: "Undergraduate Research Achievement Award",
        titleZh: "西南财经大学本科生科研成果奖",
        institution: "Southwestern University of Finance and Economics",
        year: "2025",
        url: "",
        notes: []
      },

      {
        id: 6,
        title: "Research and Innovation Scholarship",
        titleZh: "西南财经大学科研科创奖学金",
        institution: "Southwestern University of Finance and Economics",
        year: "2024",
        url: "",
        notes: []
      },

      {
        id: 7,
        title: "Research and Innovation Scholarship",
        titleZh: "西南财经大学科研科创奖学金",
        institution: "Southwestern University of Finance and Economics",
        year: "2023",
        url: "",
        notes: []
      },

      {
        id: 8,
        title: "Merit Student Award",
        titleZh: "西南财经大学三好学生",
        institution: "Southwestern University of Finance and Economics",
        year: "2023",
        url: "",
        notes: []
      },

      {
        id: 9,
        title: "First Prize, 18th Economics Knowledge Competition (Team Leader)",
        titleZh: "第十八届西南财经大学经济学知识竞赛一等奖（负责人）",
        institution: "Southwestern University of Finance and Economics",
        year: "2023",
        url: "",
        notes: []
      },

      {
        id: 10,
        title: "Second Prize (Sichuan Division), 14th National Undergraduate Mathematics Competition",
        titleZh: "第十四届全国大学生数学竞赛四川省二等奖",
        institution: "",
        year: "2023",
        url: "",
        notes: []
      }

    ],


    /* =======================================================
       Conferences
       ======================================================= */

    conferences: [

      {
        id: 1,

        title:
          "",

        conference: "China Young Economists Forum\nThe 6th CCER–NCER Symposium on the Chinese Economy",

        location:
          "Beijing, China",

        date:
          "2026",

        type:
          "Presentation"
      },
       
       {
        id: 2,

        title:
          "",

        conference:
          "The 25th China Economics Annual Conference\nThe 12th International Workshop on Regional, Urban, and Spatial Economics in China\nThe 5th Academic Forum on Intergenerational Mobility in China",

        location:
          "Shanghai, China",

        date:
          "2025",

        type:
          "Presentation"
      }

    ],


    /* =======================================================
       Education
       ======================================================= */

    education: [

      {
        id: 1,

        degree:
          "Ph.D. in Economic History",

        school:
          "Renmin University of China",

        year:
          "2025–Present"
      },


      {
        id: 2,

        degree:
          "B.S. in Economics",

        school:
          "Southwestern University of Finance and Economics",

        year:
          "2021–2025"
      }

    ],


    /* =======================================================
       Contact
       ======================================================= */

    contact: {

      email:
        "haolun_xu@ruc.edu.cn",

      cv:
        "cv.pdf",

      github: "",

      scholar: "",

      orcid:
        "https://orcid.org/my-orcid?orcid=0009-0003-4418-6177"

    }

  };


  /* Shared URL policy for the editor and public pages. Keep relative
     paths relative so downloads also work from an unpacked local copy. */
  window.siteURL = function (value, kind) {
    if (typeof value !== "string" || /[\u0000-\u001f\u007f-\u009f\\]/.test(value)) return "";
    const href = value.trim();
    if (!href || href.startsWith("//")) return "";

    if (kind === "avatar" && /^data:/i.test(href)) {
      const match = /^data:image\/(?:jpeg|png|webp|gif);base64,([a-z0-9+/]+)(={0,2})$/i.exec(href);
      if (!match) return "";
      const size = match[1].length, padding = match[2].length;
      if (size % 4 === 1 || (padding && (size + padding) % 4 !== 0)) return "";
      return href;
    }

    if (!/^[a-z][a-z0-9+.-]*:/i.test(href)) {
      return kind === "external" ? "" : href;
    }
    if (!/^https?:\/\/[^/?#]/i.test(href)) return "";
    try {
      const target = new URL(href);
      if (target.username || target.password) return "";
      if (kind === "avatar" && target.protocol !== "https:") return "";
      return href;
    } catch {
      return "";
    }
  };

  const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const clone = value => JSON.parse(JSON.stringify(value));

  // Accept both legacy plain text and the editor's structured author lists.
  function readField(key, value) {
    if (key in Object.prototype || key === "prototype") return undefined;
    if (key === "authors" || key === "coauthors") {
      if (typeof value === "string") return value;
      return Array.isArray(value) ? value.filter(author =>
        typeof author === "string" || (isRecord(author) && typeof author.name === "string")
      ) : [];
    }
    if (key === "abstract" && typeof value !== "string") return "";
    if (key === "notes" && Array.isArray(value)) return value.filter(note => typeof note === "string");
    return value;
  }

  // Merge into a fresh copy. Arrays are editor-owned lists, never merged by
  // index. An explicitly empty array is a valid request to hide the section.
  function merge(base, saved) {
    if (Array.isArray(base)) {
      if (!Array.isArray(saved)) return base;
      const rows = saved.filter(isRecord);
      return saved.length && !rows.length ? base : rows;
    }
    if (isRecord(base)) {
      if (isRecord(saved)) {
        for (const [key, value] of Object.entries(saved)) {
          base[key] = key in base ? merge(base[key], value) : value;
        }
      }
      return base;
    }
    return typeof saved === typeof base ? saved : base;
  }

  function migrate(data, saved) {
    // Older v7 copies included only the first two awards. Never repopulate
    // an intentionally cleared or custom list.
    const awards = data.honorsAwards;
    if (awards.length === 2 && DEFAULTS.honorsAwards.slice(0, 2).every(original =>
      awards.some(item => item.title === original.title &&
        String(item.year).trim() === original.year && (item.institution || "") === original.institution)
    )) {
      awards.push(...clone(DEFAULTS.honorsAwards.slice(2)));
    }

    const thesis = saved.dissertation;
    if (isRecord(thesis) && !("topic" in thesis)) {
      // Preserve older custom titles and restore only the original blank placeholder.
      if (typeof thesis.title === "string" && thesis.title.trim()) {
        data.dissertation.topic = thesis.title;
      } else if (["summary", "status", "latestUpdate", "updated", "link"].every(
          key => !String(thesis[key] || "").trim()) &&
          !thesis.chapters?.length && !thesis.papers?.length && !thesis.overall &&
          (!Array.isArray(thesis.milestones) || !thesis.milestones.some(step => step?.status))) {
        data.dissertation = clone(DEFAULTS.dissertation);
      }
    }

    for (const paper of data.workingPapers) {
      if ("notes" in paper) continue;
      const original = DEFAULTS.workingPapers.find(item => item.id === paper.id);
      paper.notes = clone(original?.notes || []);
    }
    return data;
  }

  window.getDefaults = () => clone(DEFAULTS);

  window.loadSiteData = function () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const saved = raw && JSON.parse(raw, readField);
      if (isRecord(saved)) return migrate(merge(clone(DEFAULTS), saved), saved);
    } catch {
      // Storage may be disabled or corrupt. Reading never overwrites a saved draft.
    }
    return clone(DEFAULTS);
  };

  window.saveSiteData = function (data) {
    if (!isRecord(data)) return false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  };

  window.resetSiteData = function () {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return clone(DEFAULTS);
    } catch {
      return null;
    }
  };
})();
