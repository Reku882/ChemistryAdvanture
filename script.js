document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const levelScreen = document.getElementById('level-screen');
    const winScreen = document.getElementById('win-screen');
    const startButton = document.getElementById('start-button');
    const nextLevelButton = document.getElementById('next-level-button');
    const restartButton = document.getElementById('restart-button');

    const levelTitle = document.getElementById('level-title');
    const bossImage = document.getElementById('boss-image');
    const bossDialogue = document.getElementById('boss-dialogue');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const optionButtons = document.querySelectorAll('.option-button');
    const feedbackMessage = document.getElementById('feedback-message');

    let currentLevel = 0;
    let questions = []; // จะโหลดจากฟังก์ชัน loadQuestions()

    const bosses = [
        {
            name: "บอสแห่งแอลเคน (The Alkane Overlord)",
            imageClass: "alkane-overlord",
            dialogue: "ฮ่า ฮ่า ฮ่า! เจ้าหนูนักเคมี คิดจะผ่านข้าไปง่ายๆ หรือ? จงตอบคำถามนี้ หากเจ้าทำได้ ข้าจะเปิดทางให้เจ้า!"
        },
        {
            name: "ราชินีแห่งแอลคีน (The Alkene Queen)",
            imageClass: "alkene-queen",
            dialogue: "คารวะนักผจญภัย... แต่เส้นทางนี้ไม่ง่ายอย่างที่คิด จงตอบคำถามของข้า หากเจ้าคู่ควรที่จะก้าวต่อไป!"
        },
        {
            name: "จ้าวแห่งแอลไคน์ (The Alkyne Master)",
            imageClass: "alkyne-master",
            dialogue: "ผู้ใดกล้าบุกรุกอาณาจักรของข้า! หากเจ้าต้องการผ่านไป จงแสดงความรู้ให้ข้าประจักษ์!"
        },
        {
            name: "ท่านลอร์ดแห่งแอลกอฮอล์ (The Alcohol Lord)",
            imageClass: "alcohol-lord",
            dialogue: "ยินดีต้อนรับสู่โรงกลั่นของข้า... ก่อนดื่มด่ำความสำเร็จ เจ้าต้องตอบคำถามง่ายๆ เสียก่อน!"
        },
        {
            name: "จักรพรรดิแห่งกรดคาร์บอกซิลิก (The Carboxylic Acid Emperor)",
            imageClass: "carboxylic-emperor",
            dialogue: "ในที่สุดเจ้าก็มาถึง... ข้าคือบททดสอบสุดท้ายของเจ้า จงตอบคำถามนี้ หากเจ้าคู่ควรที่จะเป็นผู้เชี่ยวชาญเคมีอินทรีย์!"
        }
    ];

    // ฟังก์ชันสำหรับโหลดคำถาม
    function loadQuestions() {
        questions = [
            {
                question: "สารประกอบไฮโดรคาร์บอนที่มีพันธะเดี่ยวทั้งหมดเรียกว่าอะไร?",
                options: {
                    A: "ก) แอลคีน (Alkene)",
                    B: "ข) แอลไคน์ (Alkyne)",
                    C: "ค) แอลเคน (Alkane)",
                    D: "ง) อะโรมาติก (Aromatic)"
                },
                correct: "C"
            },
            {
                question: "สารประกอบไฮโดรคาร์บอนที่มีพันธะคู่อย่างน้อยหนึ่งพันธะเรียกว่าอะไร?",
                options: {
                    A: "ก) แอลเคน (Alkane)",
                    B: "ข) แอลคีน (Alkene)",
                    C: "ค) แอลไคน์ (Alkyne)",
                    D: "ง) แอลกอฮอล์ (Alcohol)"
                },
                correct: "B"
            },
            {
                question: "สารประกอบไฮโดรคาร์บอนที่มีพันธะสามอย่างน้อยหนึ่งพันธะเรียกว่าอะไร?",
                options: {
                    A: "ก) อีเทอร์ (Ether)",
                    B: "ข) เอสเทอร์ (Ester)",
                    C: "ค) แอลเคน (Alkane)",
                    D: "ง) แอลไคน์ (Alkyne)"
                },
                correct: "D"
            },
            {
                question: "หมู่ฟังก์ชันที่พบในแอลกอฮอล์คือหมู่ใด?",
                options: {
                    A: "ก) -COOH",
                    B: "ข) -CHO",
                    C: "ค) -OH",
                    D: "ง) -NH2"
                },
                correct: "C"
            },
            {
                question: "หมู่ฟังก์ชันที่พบในกรดคาร์บอกซิลิกคือหมู่ใด?",
                options: {
                    A: "ก) -OR",
                    B: "ข) -COOR",
                    C: "ค) -COOH",
                    D: "ง) -C=O"
                },
                correct: "C"
            }
        ];
    }

    function showScreen(screenToShow) {
        startScreen.classList.remove('active');
        levelScreen.classList.remove('active');
        winScreen.classList.remove('active');
        screenToShow.classList.add('active');
    }

    function loadLevel(levelIndex) {
        if (levelIndex >= questions.length) {
            showScreen(winScreen);
            return;
        }

        currentLevel = levelIndex;
        const currentQuestion = questions[currentLevel];
        const currentBoss = bosses[currentLevel];

        levelTitle.textContent = `ด่านที่ ${currentLevel + 1}: ${currentBoss.name}`;
        bossImage.className = ''; // Clear existing classes
        bossImage.classList.add(currentBoss.imageClass);
        bossDialogue.textContent = currentBoss.dialogue;
        questionText.textContent = currentQuestion.question;

        optionButtons.forEach(button => {
            const optionKey = button.dataset.option;
            button.textContent = currentQuestion.options[optionKey];
            button.onclick = () => checkAnswer(optionKey, currentQuestion.correct);
            button.disabled = false; // Enable buttons for new question
            button.style.backgroundColor = '#2196F3'; // Reset button color
        });

        feedbackMessage.textContent = '';
        feedbackMessage.className = '';
        nextLevelButton.classList.add('hidden'); // Hide next level button
        showScreen(levelScreen);
    }

    function checkAnswer(selectedOption, correctAnswer) {
        optionButtons.forEach(button => {
            button.disabled = true; // Disable all options after selection
            if (button.dataset.option === correctAnswer) {
                button.style.backgroundColor = '#4CAF50'; // Highlight correct answer in green
            }
            if (button.dataset.option === selectedOption && selectedOption !== correctAnswer) {
                button.style.backgroundColor = '#F44336'; // Highlight incorrect selected answer in red
            }
        });

        if (selectedOption === correctAnswer) {
            feedbackMessage.textContent = 'ถูกต้อง! คุณเอาชนะบอสได้แล้ว!';
            feedbackMessage.className = 'correct';
            nextLevelButton.classList.remove('hidden');
        } else {
            feedbackMessage.textContent = 'ผิด! ลองใหม่นะ (แต่เกมนี้ไม่มีพลังชีวิตนะ แค่ตอบให้ถูก!)';
            feedbackMessage.className = 'incorrect';
            // ในเกมนี้ ผู้เล่นต้องตอบให้ถูกถึงจะไปต่อได้
            // เพื่อความเรียบง่าย จะให้ผู้เล่นลองใหม่ได้
            optionButtons.forEach(button => button.disabled = false); // Re-enable for retry
            // หรือจะเพิ่ม logic ให้แสดงปุ่มลองใหม่ หรือ restart ด่าน
        }
    }

    // Event Listeners
    startButton.addEventListener('click', () => {
        loadQuestions(); // โหลดคำถามเมื่อเริ่มเกม
        loadLevel(0);
    });

    nextLevelButton.addEventListener('click', () => {
        loadLevel(currentLevel + 1);
    });

    restartButton.addEventListener('click', () => {
        currentLevel = 0; // Reset level
        loadQuestions(); // Reset questions for new game
        loadLevel(currentLevel);
    });

    // เริ่มต้นแสดงหน้าจอเริ่มต้นเมื่อโหลดหน้าเว็บ
    showScreen(startScreen);
});