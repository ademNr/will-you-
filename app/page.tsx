'use client';

import { useState, useEffect, FormEvent, CSSProperties } from 'react';
import styles from './page.module.css';

interface Answer {
  question: string;
  answer: string;
}

interface Feedback {
  text: string;
  id: number;
}

export default function Home() {
  const [step, setStep] = useState('name'); // name, quiz, proposal, success
  const [name, setName] = useState('');
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  // No Button State
  const [noBtnStyle, setNoBtnStyle] = useState<CSSProperties>({});
  const [noBtnText, setNoBtnText] = useState('لا');

  // Feedback State
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  // Tunisian dialect for "No" button hover
  const noBtnHoverTexts = ["متأكدة؟", "فكر مليح!", "يا بنتي لا!", "حرام عليك 😢", "اضغطي نعم!", "بليززز", "💔", "شبيك هكا؟", "فرصة لا تعاد!"];

  const questions = [
    {
      question: "وين تحب نسافرو مع بعضنا؟ ✈️",
      options: ["باريس، فرنسا 🇫🇷", "المالديف 🏝️", "طوكيو، اليابان 🇯🇵", "روما، إيطاليا 🇮🇹"],
      answer: "" // Any answer is valid
    },
    {
      question: "شنوة الكادو اللي يفرحك توة؟ 🎁",
      options: ["بوكيه نوار 🌸", "خاتم 💍", "شكلاطة 🍫", "جواب مكتوب باليد 💌"],
      answer: ""
    },
    {
      question: "شنوة أكثر ماكلة تحب ناكلوها مع بعضنا؟ 🍕",
      options: ["مقرونة 🍝", "تاكوس  🌮", "سوشي 🍣", "ماكلة تونسية  🍖"],
      answer: ""
    },
    {
      question: "تحبني والا لا؟ 😉",
      options: ["نحبك برشا!", "نموت عليك!", "أكيد يا روحي"],
      answer: "نحبك برشا!"
    }
  ];

  const showFeedback = (text: string) => {
    const id = Date.now();
    setFeedback({ text, id });
    setTimeout(() => {
      setFeedback(null);
    }, 1500);
  };

  const handleNameSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      showFeedback(`أهلا بيك يا ${name}! ✨`);
      setStep('quiz');
    }
  };

  const handleQuizAnswer = (option: string) => {
    const newAnswers = [...answers, { question: questions[quizIndex].question, answer: option }];
    setAnswers(newAnswers);

    // Rotating feedback messages in Tunisian
    const feedbacks = ["اختيار هايل! 💖", "كنت نعرف! 😉", "ذوقك مزيان! ✨", "صحيت! 😋"];
    showFeedback(feedbacks[quizIndex % feedbacks.length]);

    setTimeout(() => {
      if (quizIndex < questions.length - 1) {
        setQuizIndex(quizIndex + 1);
      } else {
        setStep('proposal');
      }
    }, 1000);
  };

  const [isEscaping, setIsEscaping] = useState(false);

  // Optimized move logic
  const moveNoButton = () => {
    if (typeof window === 'undefined') return;

    const padding = 20;
    const btnWidth = 120;
    const btnHeight = 50;

    const maxWidth = window.innerWidth - btnWidth - padding;
    const maxHeight = window.innerHeight - btnHeight - padding;

    const x = Math.max(padding, Math.random() * maxWidth);
    const y = Math.max(padding, Math.random() * maxHeight);

    setNoBtnStyle({
      position: 'fixed',
      left: `${x}px`,
      top: `${y}px`,
    });

    const randomText = noBtnHoverTexts[Math.floor(Math.random() * noBtnHoverTexts.length)];
    setNoBtnText(randomText);
  };

  const handleNoInteraction = () => {
    setIsEscaping(true);
    moveNoButton();
  };

  const handleYesClick = async () => {
    showFeedback("أحلى نهار في حياتي! 💍❤️");
    setStep('success');
    // Save to DB
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          quizAnswers: answers,
          accepted: true
        }),
      });
    } catch (error) {
      console.error('Failed to save', error);
    }
  };

  return (
    <main className={styles.container}>

      {/* Feedback Overlay */}
      {feedback && (
        <div className={styles.feedbackOverlay} key={feedback.id}>
          <div className={styles.feedbackContent}>
            {feedback.text}
          </div>
        </div>
      )}

      {step === 'name' && (
        <div className={styles.card}>
          <h1 className={styles.title}>مرحبا يا مزيانة ❤️</h1>
          <p className={styles.questionText}>عندي ليك شوية أسئلة...</p>
          <form onSubmit={handleNameSubmit} style={{ width: '100%' }}>
            <input
              type="text"
              placeholder="اكتب اسمك يا تحفونة؟"
              className={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <button type="submit" className={styles.button} style={{ marginTop: '1.5rem', width: '100%' }}>هيا نبداو</button>
          </form>
        </div>
      )}

      {step === 'quiz' && (
        <div className={styles.card}>
          <h2 className={styles.title} style={{ fontSize: '2rem' }}>سؤال رقم {quizIndex + 1}</h2>
          <p className={styles.questionText}>{questions[quizIndex].question}</p>
          <div className={styles.optionsGrid}>
            {questions[quizIndex].options.map((option, idx) => (
              <button
                key={idx}
                className={styles.button}
                onClick={() => handleQuizAnswer(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'proposal' && (
        <div className={styles.card}>
          <h1 className={styles.title}>سؤال لخر ومهم برشا...</h1>
          <p className={styles.questionText} style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
            تقبل تتخطب ليا ونكملو حياتنا مع بعضنا؟ 💍
          </p>
          <div className={styles.buttonGroup}>
            <button
              className={`${styles.button} ${styles.yesButton}`}
              onClick={handleYesClick}
            >
              أكيد موافقة! 😍
            </button>

            <button
              className={`${styles.button} ${styles.noButton}`}
              style={isEscaping ? noBtnStyle : { position: 'static' }}
              onMouseEnter={handleNoInteraction}
              onTouchStart={handleNoInteraction}
            >
              {noBtnText}
            </button>
          </div>
        </div>
      )}

      {step === 'success' && (
        <div className={styles.card}>
          <div className={styles.heart}>❤️💍</div>
          <h1 className={styles.title}>قلت اي!!</h1>
          <p className={styles.questionText}>
            مبروك علينا يا {name}!
            <br />

          </p>
        </div>
      )}

    </main>
  );
}
