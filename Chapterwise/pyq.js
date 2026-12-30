// ============================================
// 12th History PYQ Data - Chapterwise
// Question mein "img" field optional hai (photo denge to yahan path dena)
// ============================================

const pyqData = [
  {
    chapter: "1. Bricks, Beads and Bones",
    questions: [
      {
        q: "Harappan civilization mein 'Great Bath' kahan mila?",
        img: "", // yahan image path daalna (e.g. "images/greatbath.jpg") - khaali chhodo agar photo nahi
        options: ["Mohenjo-daro", "Harappa", "Lothal", "Kalibangan"],
        answer: 0
      },
      {
        q: "Harappan script ke baare mein kya sahi hai?",
        img: "",
        options: ["Yeh alphabetic thi", "Yeh undeciphered (abhi tak padhi nahi gayi)", "Yeh Sanskrit mein thi", "Yeh Arabic thi"],
        answer: 1
      },
      {
        q: "Harappa civilization ka kaal (period) hai?",
        img: "",
        options: ["2600-1900 BCE", "1500-1000 BCE", "5000-3000 BCE", "1000-500 BCE"],
        answer: 0
      }
    ]
  },
  {
    chapter: "2. Kings, Farmers and Towns",
    questions: [
      {
        q: "Maurya empire ka sabse mashhoor ruler kaun tha?",
        img: "",
        options: ["Chandragupta Maurya", "Ashoka", "Bindusara", "Samudragupta"],
        answer: 1
      },
      {
        q: "Ashoka ka dharm lekh (inscriptions) kis lipi mein likhe gaye the?",
        img: "",
        options: ["Devanagari", "Brahmi", "Kharoshthi", "Tamil"],
        answer: 1
      },
      {
        q: "Megasthenes kis desh ka rajya dut (ambassador) tha?",
        img: "",
        options: ["Greece", "China", "Persia", "Rome"],
        answer: 0
      }
    ]
  },
  {
    chapter: "3. Kinship, Caste and Class",
    questions: [
      {
        q: "Mahabharata ka mukhya theme kya hai?",
        img: "",
        options: ["Kinship aur dharma", "Vyapar", "Kheti", "Samudrik yatra"],
        answer: 0
      },
      {
        q: "Manusmriti kis baare mein hai?",
        img: "",
        options: ["Rajya prashasan", "Varna system aur samajik niyam", "Ayurveda", "Ganit"],
        answer: 1
      }
    ]
  },
  {
    chapter: "4. Thinkers, Beliefs and Buildings",
    questions: [
      {
        q: "Buddha ne apna pehla updesh kahan diya?",
        img: "",
        options: ["Bodh Gaya", "Sarnath", "Lumbini", "Kushinagar"],
        answer: 1
      },
      {
        q: "Mahayana Buddhism ki ek visheshta kya hai?",
        img: "",
        options: ["Buddha ki murti puja", "Vedon ka palan", "Yagya", "Varna system"],
        answer: 0
      },
      {
        q: "Jainism ke sansthapak kaun the?",
        img: "",
        options: ["Mahavira", "Buddha", "Gosala", "Kapila"],
        answer: 0
      }
    ]
  },
  {
    chapter: "5. Through the Eyes of Travellers",
    questions: [
      {
        q: "Al-Biruni kis desh se aaya tha?",
        img: "",
        options: ["Persia", "Arabia", "China", "Turkey"],
        answer: 1
      },
      {
        q: "Ibn Battuta ne apni yatra ka vivaran kis kitab mein likha?",
        img: "",
        options: ["Rihla", "Kitab-ul-Hind", "Tuzuk-i-Babri", "Ain-i-Akbari"],
        answer: 0
      },
      {
        q: "Bernier kis desh ka traveller tha?",
        img: "",
        options: ["France", "England", "Italy", "Portugal"],
        answer: 0
      }
    ]
  },
  {
    chapter: "6. Bhakti-Sufi Traditions",
    questions: [
      {
        q: "Kabir ke dohe kis bhasha mein hain?",
        img: "",
        options: ["Sanskrit", "Hindi (Awadhi/Bhojpuri mix)", "Persian", "Tamil"],
        answer: 1
      },
      {
        q: "Chishti silsila ke sansthapak kaun the?",
        img: "",
        options: ["Khwaja Moinuddin Chishti", "Nizamuddin Auliya", "Baba Farid", "Sheikh Salim"],
        answer: 0
      },
      {
        q: "Guru Nanak ne kitne udasiyan (travels) ki thin?",
        img: "",
        options: ["2", "3", "4", "5"],
        answer: 2
      }
    ]
  },
  {
    chapter: "7. An Imperial Capital: Vijayanagara",
    questions: [
      {
        q: "Vijayanagara empire ki sthapna kisne ki?",
        img: "",
        options: ["Harihara aur Bukka", "Krishnadeva Raya", "Rama Raya", "Saluva Narasimha"],
        answer: 0
      },
      {
        q: "Vijayanagara ka sabse mashhoor ruler kaun tha?",
        img: "",
        options: ["Krishnadeva Raya", "Harihara I", "Bukka", "Devaraya II"],
        answer: 0
      },
      {
        q: "Hampi ke khandaher kis rajya ke hain?",
        img: "",
        options: ["Mughal", "Vijayanagara", "Maurya", "Chola"],
        answer: 1
      }
    ]
  },
  {
    chapter: "8. Peasants, Zamindars and the State",
    questions: [
      {
        q: "Ain-i-Akbari kisne likhi?",
        img: "",
        options: ["Abul Fazl", "Badauni", "Faizi", "Birbal"],
        answer: 0
      },
      {
        q: "Mughal kaal mein 'jins-i-kamil' ka matlab kya tha?",
        img: "",
        options: ["Best crops (like cotton, sugarcane)", "Land tax", "Soldier", "Trader"],
        answer: 0
      }
    ]
  },
  {
    chapter: "9. Colonialism and the Countryside",
    questions: [
      {
        q: "Permanent Settlement kisne lagu kiya?",
        img: "",
        options: ["Lord Cornwallis", "Lord Wellesley", "Lord Dalhousie", "Warren Hastings"],
        answer: 0
      },
      {
        q: "Ryotwari system kis se sambandhit hai?",
        img: "",
        options: ["Zamindar", "Kisan (ryot) se direct tax", "Vyapari", "Sipahi"],
        answer: 1
      }
    ]
  },
  {
    chapter: "10. Rebels and the Raj",
    questions: [
      {
        q: "1857 ki kranti ka turant karan kya tha?",
        img: "",
        options: ["Enfield rifle ki cartridge", "Bengal ka vibhajan", "Salt tax", "Rowlatt Act"],
        answer: 0
      },
      {
        q: "1857 ki kranti ka netritva Meerut se kisne kiya?",
        img: "",
        options: ["Mangal Pandey", "Bahadur Shah Zafar", "Nana Saheb", "Rani Laxmibai"],
        answer: 0
      }
    ]
  },
  {
    chapter: "11. Mahatma Gandhi and Nationalist Movement",
    questions: [
      {
        q: "Champaran Satyagraha kis saal hua?",
        img: "",
        options: ["1917", "1919", "1920", "1930"],
        answer: 0
      },
      {
        q: "Dandi March kis saal hua?",
        img: "",
        options: ["1930", "1920", "1942", "1919"],
        answer: 0
      },
      {
        q: "Non-Cooperation Movement kab shuru hua?",
        img: "",
        options: ["1920", "1919", "1930", "1942"],
        answer: 0
      }
    ]
  },
  {
    chapter: "12. Framing the Constitution",
    questions: [
      {
        q: "Constitution Drafting Committee ke chairman kaun the?",
        img: "",
        options: ["Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Rajendra Prasad", "Sardar Patel"],
        answer: 0
      },
      {
        q: "Constitution kab lagu hua?",
        img: "",
        options: ["26 January 1950", "15 August 1947", "26 November 1949", "2 October 1950"],
        answer: 0
      }
    ]
  }
];

// ============================================
// LOGIC (isko change nahi karna)
// ============================================

let currentChapter = 0;
let submitted = false;

const chapterBar = document.getElementById("chapterBar");
const quizDiv = document.getElementById("quiz");
const submitBtn = document.getElementById("submitBtn");
const scoreBox = document.getElementById("scoreBox");
const resetBtn = document.getElementById("resetBtn");

function buildChapterButtons() {
  chapterBar.innerHTML = "";
  pyqData.forEach((ch, idx) => {
    const btn = document.createElement("button");
    btn.className = "chapter-btn" + (idx === currentChapter ? " active" : "");
    btn.textContent = ch.chapter;
    btn.onclick = () => {
      currentChapter = idx;
      submitted = false;
      buildChapterButtons();
      renderQuiz();
      scoreBox.className = "score-box";
      scoreBox.textContent = "";
      submitBtn.disabled = false;
      resetBtn.classList.add("hidden");
    };
    chapterBar.appendChild(btn);
  });
}

function renderQuiz() {
  submitted = false;
  const ch = pyqData[currentChapter];
  quizDiv.innerHTML = "";

  ch.questions.forEach((q, qi) => {
    const card = document.createElement("div");
    card.className = "question-card";

    const qText = document.createElement("div");
    qText.className = "q-text";
    qText.textContent = `${qi + 1}. ${q.q}`;
    card.appendChild(qText);

    if (q.img && q.img.trim() !== "") {
      const img = document.createElement("img");
      img.className = "q-image";
      img.src = q.img;
      img.alt = "Question image";
      card.appendChild(img);
    }

    const opts = document.createElement("div");
    opts.className = "options";

    q.options.forEach((opt, oi) => {
      const label = document.createElement("label");
      label.className = "option";
      label.dataset.q = qi;
      label.dataset.o = oi;

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "q_" + qi;
      input.value = oi;

      const span = document.createElement("span");
      span.textContent = opt;

      label.appendChild(input);
      label.appendChild(span);
      opts.appendChild(label);
    });

    card.appendChild(opts);
    quizDiv.appendChild(card);
  });

  submitBtn.disabled = false;
  scoreBox.className = "score-box";
  resetBtn.classList.add("hidden");
}

function submitQuiz() {
  if (submitted) return;
  submitted = true;

  const ch = pyqData[currentChapter];
  let score = 0;
  let total = ch.questions.length;

  ch.questions.forEach((q, qi) => {
    const selected = document.querySelector(`input[name="q_${qi}"]:checked`);
    const labels = document.querySelectorAll(`.option[data-q="${qi}"]`);

    labels.forEach((lab) => {
      lab.classList.add("disabled");
      const oi = parseInt(lab.dataset.o);
      if (oi === q.answer) lab.classList.add("correct");
    });

    if (selected) {
      const val = parseInt(selected.value);
      if (val === q.answer) {
        score++;
      } else {
        // wrong option ko red karo
        const wrongLab = document.querySelector(`.option[data-q="${qi}"][data-o="${val}"]`);
        if (wrongLab) wrongLab.classList.add("wrong");
      }
    }
  });

  const percent = (score / total) * 100;
  scoreBox.classList.add("show");
  if (percent >= 50) {
    scoreBox.className = "score-box show score-green";
    scoreBox.textContent = `🎉 Sahi! Score: ${score}/${total} (${percent.toFixed(0)}%)`;
  } else {
    scoreBox.className = "score-box show score-red";
    scoreBox.textContent = `❌ Galat! Score: ${score}/${total} (${percent.toFixed(0)}%) - Thoda aur padhai karo!`;
  }

  submitBtn.disabled = true;
  resetBtn.classList.remove("hidden");
}

function resetQuiz() {
  renderQuiz();
}

submitBtn.addEventListener("click", submitQuiz);
resetBtn.addEventListener("click", resetQuiz);

// Init
buildChapterButtons();
renderQuiz();
