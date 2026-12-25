
/* =====================================================
   STUDYHUB 6 - SCRIPT.JS
   1. Luyện tập và chấm điểm
   2. Đúng - sai, trả lời ngắn, tự luận
   3. Tạo đề thi tối đa 20 câu
   4. Đồng hồ đếm ngược
   5. AI hỗ trợ chấm tự luận
   6. Lưu tiến độ học tập
===================================================== */

"use strict";

/* =====================================================
   1. CẤU HÌNH
===================================================== */

// Sau khi triển khai Vercel, thay URL bên dưới bằng URL API thật.
const AI_API_URL =
    "https://YOUR-VERCEL-PROJECT.vercel.app/api/grade";

const STORAGE_KEY = "studyhub6_progress";

const SUBJECTS = {
    k: {
        bank: "biology",
        name: "Khoa học tự nhiên 6",
        container: "kquestions",
        score: "kscore",
        progress: "progressKHTN"
    },

    s: {
        bank: "history",
        name: "Lịch sử 6",
        container: "squestions",
        score: "sscore",
        progress: "progressHistory"
    }
};

let examTimer = null;
let examRemaining = 0;
let currentExam = [];
let examSubmitted = false;


/* =====================================================
   2. HÀM TIỆN ÍCH
===================================================== */

function $(id) {
    return document.getElementById(id);
}

function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getBank(subjectKey) {
    const config = SUBJECTS[subjectKey];

    if (!config || !window.QUESTION_BANK) {
        return null;
    }

    return window.QUESTION_BANK[config.bank] || null;
}

function getAllMCQ(subjectKey) {
    const bank = getBank(subjectKey);

    if (!bank) return [];

    return [
        ...(bank.main || []),
        ...(bank.created || [])
    ];
}

function showToast(message) {
    const toast = $("toast");
    const toastMessage = $("toastMessage");

    if (!toast || !toastMessage) {
        alert(message);
        return;
    }

    toastMessage.textContent = message;
    toast.hidden = false;

    clearTimeout(showToast.timeout);

    showToast.timeout = setTimeout(() => {
        toast.hidden = true;
    }, 3000);
}

function saveProgress() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(progressData)
        );
    } catch (error) {
        console.warn("Không thể lưu tiến độ:", error);
    }
}

function loadProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return {};

        return JSON.parse(saved);
    } catch {
        return {};
    }
}

let progressData = loadProgress();


/* =====================================================
   3. THEO DÕI TIẾN ĐỘ
===================================================== */

function updateProgress(subjectKey, correct, total) {
    if (!progressData[subjectKey]) {
        progressData[subjectKey] = {
            attempts: 0,
            correct: 0,
            total: 0
        };
    }

    const data = progressData[subjectKey];

    data.attempts++;
    data.correct += correct;
    data.total += total;

    saveProgress();
    renderProgress();
}

function renderProgress() {
    Object.keys(SUBJECTS).forEach(key => {
        const config = SUBJECTS[key];
        const element = $(config.progress);

        if (!element) return;

        const data = progressData[key];

        if (!data || data.attempts === 0) {
            element.textContent = "Chưa có dữ liệu";
            return;
        }

        const percent = data.total
            ? Math.round(data.correct / data.total * 100)
            : 0;

        element.textContent =
            `${data.attempts} lượt làm bài · ${percent}% chính xác`;
    });
}


/* =====================================================
   4. TẠO KHUNG CÂU HỎI
===================================================== */

function createCard(question, number, type) {
    const card = document.createElement("article");

    card.className = "qa";
    card.dataset.questionId = question.id;
    card.dataset.questionType = type;

    const title = document.createElement("p");

    title.className = "question-title";
    title.textContent = `Câu ${number}. ${question.question}`;

    card.appendChild(title);

    if (question.difficulty) {
        const difficulty = document.createElement("small");

        difficulty.className = "question-difficulty";
        difficulty.textContent =
            `Độ khó: ${question.difficulty}`;

        card.appendChild(difficulty);
    }

    return card;
}

function createButton(text, callback, className = "action answer-button") {
    const button = document.createElement("button");

    button.type = "button";
    button.className = className;
    button.textContent = text;
    button.addEventListener("click", callback);

    return button;
}

function showFeedback(card, correct, answer, explanation) {
    let feedback = card.querySelector(".answer-feedback");

    if (!feedback) {
        feedback = document.createElement("div");
        feedback.className = "answer-feedback";
        card.appendChild(feedback);
    }

    feedback.className = correct
        ? "answer-feedback correct"
        : "answer-feedback wrong";

    const heading = document.createElement("strong");

    heading.textContent = correct
        ? "✓ Chính xác!"
        : "✗ Chưa chính xác!";

    const answerElement = document.createElement("p");

    answerElement.textContent = `Đáp án: ${answer}`;

    feedback.replaceChildren(heading, answerElement);

    if (explanation) {
        const explain = document.createElement("p");

        explain.className = "explanation";
        explain.textContent = `Giải thích: ${explanation}`;

        feedback.appendChild(explain);
    }

    card.classList.add("answered");
}


/* =====================================================
   5. HIỂN THỊ TRẮC NGHIỆM
===================================================== */

function renderMCQ(subjectKey, questions, container) {
    questions.forEach((question, index) => {
        const card = createCard(question, index + 1, "mcq");

        const optionsBox = document.createElement("div");

        optionsBox.className = "opts";

        const groupName =
            `practice_${subjectKey}_${question.id}`;

        question.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");

            label.className = "option-label";

            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = groupName;
            radio.value = optionIndex;

            const text = document.createElement("span");

            text.textContent =
                `${String.fromCharCode(65 + optionIndex)}. ${option}`;

            label.append(radio, text);
            optionsBox.appendChild(label);
        });

        card.appendChild(optionsBox);

        const button = createButton("Trả lời", () => {
            const selected = card.querySelector(
                `input[name="${groupName}"]:checked`
            );

            if (!selected) {
                showToast("Em hãy chọn một đáp án!");
                return;
            }

            const chosen = Number(selected.value);
            const correctIndex = Number(question.answer);

            const isCorrect = chosen === correctIndex;

            const correctText =
                `${String.fromCharCode(65 + correctIndex)}. ${question.options[correctIndex]}`;

            showFeedback(
                card,
                isCorrect,
                correctText,
                question.explanation
            );

            card.querySelectorAll("input").forEach(input => {
                input.disabled = true;
            });

            button.disabled = true;

            updatePracticeScore(subjectKey);
        });

        card.appendChild(button);
        container.appendChild(card);
    });
}


/* =====================================================
   6. HIỂN THỊ ĐÚNG - SAI
===================================================== */

function renderTrueFalse(subjectKey, groups, container) {
    if (!groups || !groups.length) return;

    const heading = document.createElement("h3");

    heading.textContent = "Phần II. Câu hỏi đúng - sai";

    container.appendChild(heading);

    groups.forEach((group, index) => {
        const card = createCard(group, index + 1, "truefalse");

        const selects = [];

        (group.statements || []).forEach((statement, i) => {
            const row = document.createElement("div");

            row.className = "tf-statement";

            const text = document.createElement("p");

            text.textContent =
                `${String.fromCharCode(97 + i)}. ${statement.text}`;

            const select = document.createElement("select");

            select.innerHTML = `
                <option value="">-- Chọn đáp án --</option>
                <option value="true">Đúng</option>
                <option value="false">Sai</option>
            `;

            selects.push(select);

            row.append(text, select);
            card.appendChild(row);
        });

        const button = createButton("Trả lời", () => {
            if (selects.some(select => select.value === "")) {
                showToast("Em hãy trả lời tất cả các ý!");
                return;
            }

            let correctCount = 0;
            const explanations = [];

            group.statements.forEach((statement, i) => {
                const chosen = selects[i].value === "true";
                const isCorrect = chosen === statement.answer;

                if (isCorrect) correctCount++;

                explanations.push(
                    `${String.fromCharCode(97 + i)}. ${
                        statement.answer ? "Đúng" : "Sai"
                    }${statement.explanation
                        ? " - " + statement.explanation
                        : ""}`
                );

                selects[i].disabled = true;
            });

            const isCorrect =
                correctCount === group.statements.length;

            showFeedback(
                card,
                isCorrect,
                `${correctCount}/${group.statements.length} ý đúng`,
                explanations.join("\n")
            );

            button.disabled = true;

            updatePracticeScore(subjectKey);
        });

        card.appendChild(button);
        container.appendChild(card);
    });
}


/* =====================================================
   7. TRẢ LỜI NGẮN
===================================================== */

function renderShortAnswer(subjectKey, questions, container) {
    if (!questions || !questions.length) return;

    const heading = document.createElement("h3");

    heading.textContent = "Phần III. Trả lời ngắn";

    container.appendChild(heading);

    questions.forEach((question, index) => {
        const card = createCard(question, index + 1, "short");

        const input = document.createElement("input");

        input.type = "text";
        input.className = "short-answer-input";
        input.placeholder = "Nhập câu trả lời...";

        const button = createButton("Trả lời", () => {
            const value = input.value.trim();

            if (!value) {
                showToast("Em hãy nhập câu trả lời!");
                return;
            }

            const normalized = value
                .toLocaleLowerCase("vi")
                .normalize("NFC");

            const keywords = question.keywords || [];

            const isCorrect = keywords.length
                ? keywords.some(keyword =>
                    normalized.includes(
                        String(keyword)
                            .toLocaleLowerCase("vi")
                            .normalize("NFC")
                    )
                )
                : normalized === String(question.answer)
                    .toLocaleLowerCase("vi")
                    .normalize("NFC");

            input.disabled = true;
            button.disabled = true;

            showFeedback(
                card,
                isCorrect,
                question.answer,
                question.explanation
            );

            updatePracticeScore(subjectKey);
        });

        card.append(input, button);
        container.appendChild(card);
    });
}


/* =====================================================
   8. TỰ LUẬN
===================================================== */

function renderEssay(questions, container) {
    if (!questions || !questions.length) return;

    const heading = document.createElement("h3");

    heading.textContent = "Phần IV. Tự luận";

    container.appendChild(heading);

    questions.forEach((question, index) => {
        const card = createCard(question, index + 1, "essay");

        const textarea = document.createElement("textarea");

        textarea.className = "essay-input";
        textarea.rows = 5;
        textarea.placeholder = "Nhập bài làm của em...";

        const answerBox = document.createElement("div");

        answerBox.className = "answer";

        const answerTitle = document.createElement("strong");

        answerTitle.textContent = "Đáp án gợi ý";

        const answerText = document.createElement("p");

        answerText.textContent =
            question.answer || "Chưa có đáp án gợi ý.";

        answerBox.append(answerTitle, answerText);

        if (question.rubric) {
            const rubric = document.createElement("p");

            rubric.textContent = `Tiêu chí: ${question.rubric}`;

            answerBox.appendChild(rubric);
        }

        const button = createButton(
            "Xem đáp án gợi ý",
            () => {
                answerBox.classList.toggle("show");

                button.textContent =
                    answerBox.classList.contains("show")
                        ? "Ẩn đáp án"
                        : "Xem đáp án gợi ý";
            }
        );

        card.append(textarea, button, answerBox);

        container.appendChild(card);
    });
}


/* =====================================================
   9. TÍNH ĐIỂM LUYỆN TẬP
===================================================== */

function updatePracticeScore(subjectKey) {
    const config = SUBJECTS[subjectKey];
    const bank = getBank(subjectKey);

    if (!config || !bank) return;

    const container = $(config.container);

    if (!container) return;

    const cards = container.querySelectorAll(".qa");

    let answered = 0;
    let correct = 0;

    cards.forEach(card => {
        const feedback = card.querySelector(".answer-feedback");

        if (!feedback) return;

        answered++;

        if (feedback.classList.contains("correct")) {
            correct++;
        }
    });

    const scoreElement = $(config.score);

    if (scoreElement) {
        scoreElement.textContent =
            `Đúng ${correct}/${answered} câu đã trả lời.`;
    }

    if (cards.length > 0 && answered === cards.length) {
        updateProgress(subjectKey, correct, answered);

        showToast("Em đã hoàn thành phần luyện tập!");
    }
}


/* =====================================================
   10. HIỂN THỊ TOÀN BỘ CÂU HỎI
===================================================== */

function renderSubject(subjectKey) {
    const config = SUBJECTS[subjectKey];
    const bank = getBank(subjectKey);

    if (!config || !bank) return;

    const container = $(config.container);

    if (!container) {
        console.warn("Không tìm thấy vùng câu hỏi:", config.container);
        return;
    }

    container.replaceChildren();

    const questions = getAllMCQ(subjectKey);

    renderMCQ(subjectKey, questions, container);

    renderTrueFalse(
        subjectKey,
        bank.trueFalse || [],
        container
    );

    renderShortAnswer(
        subjectKey,
        bank.shortAnswer || [],
        container
    );

    renderEssay(
        bank.essay || [],
        container
    );
}


/* =====================================================
   11. LÀM LẠI BÀI
===================================================== */

window.resetQuiz = function(subjectKey) {
    if (!SUBJECTS[subjectKey]) return;

    const config = SUBJECTS[subjectKey];

    renderSubject(subjectKey);

    if ($(config.score)) {
        $(config.score).textContent = "Chưa có kết quả";
    }

    showToast("Đã làm mới bài luyện tập!");
};


/* =====================================================
   12. TẠO ĐỀ THI NGẪU NHIÊN
===================================================== */

window.createCustomExam = function(
    subjectKey,
    mainCount,
    createdCount,
    difficulty = "Tất cả"
) {
    const bank = getBank(subjectKey);

    if (!bank) return [];

    mainCount = Number(mainCount);
    createdCount = Number(createdCount);

    if (
        !Number.isInteger(mainCount) ||
        !Number.isInteger(createdCount) ||
        mainCount < 0 ||
        createdCount < 0
    ) {
        showToast("Số câu hỏi không hợp lệ!");
        return [];
    }

    if (mainCount + createdCount > 20) {
        showToast("Mỗi đề chỉ được tối đa 20 câu!");
        return [];
    }

    let main = bank.main || [];
    let created = bank.created || [];

    if (difficulty !== "Tất cả") {
        main = main.filter(q => q.difficulty === difficulty);
        created = created.filter(q => q.difficulty === difficulty);
    }

    if (
        mainCount > main.length ||
        createdCount > created.length
    ) {
        showToast(
            "Không đủ câu hỏi ở mức độ này. Hãy giảm số câu hoặc đổi độ khó."
        );

        return [];
    }

    return shuffle([
        ...shuffle(main).slice(0, mainCount),
        ...shuffle(created).slice(0, createdCount)
    ]);
};


/* =====================================================
   13. ĐỒNG HỒ ĐẾM NGƯỢC
===================================================== */

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remaining).padStart(2, "0")
    );
}

function startExamTimer(minutes) {
    clearInterval(examTimer);

    examRemaining = minutes * 60;

    const timer = $("examTimer");

    if (timer) {
        timer.textContent = formatTime(examRemaining);
    }

    examTimer = setInterval(() => {
        examRemaining--;

        if (timer) {
            timer.textContent = formatTime(examRemaining);
        }

        if (examRemaining <= 0) {
            clearInterval(examTimer);

            showToast("Đã hết thời gian làm bài!");

            submitExam();
        }
    }, 1000);
}


/* =====================================================
   14. HIỂN THỊ ĐỀ THI
===================================================== */

function renderExam(questions) {
    const workspace = $("examWorkspace");

    if (!workspace) return;

    workspace.replaceChildren();

    const heading = document.createElement("h3");

    heading.textContent = "Đề kiểm tra của em";

    const timer = document.createElement("p");

    timer.id = "examTimer";
    timer.className = "exam-timer";

    workspace.append(heading, timer);

    questions.forEach((question, index) => {
        const card = createCard(question, index + 1, "exam");

        const groupName = `exam_${question.id}`;

        const optionsBox = document.createElement("div");

        optionsBox.className = "opts";

        question.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");

            label.className = "option-label";

            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = groupName;
            radio.value = optionIndex;

            const text = document.createElement("span");

            text.textContent =
                `${String.fromCharCode(65 + optionIndex)}. ${option}`;

            label.append(radio, text);
            optionsBox.appendChild(label);
        });

        card.appendChild(optionsBox);
        workspace.appendChild(card);
    });

    const submitButton = createButton(
        "Nộp bài",
        submitExam,
        "primary-button"
    );

    submitButton.id = "submitExamButton";

    workspace.appendChild(submitButton);
}


/* =====================================================
   15. NỘP VÀ CHẤM ĐỀ THI
===================================================== */

function submitExam() {
    if (examSubmitted || !currentExam.length) return;

    examSubmitted = true;

    clearInterval(examTimer);

    let correct = 0;
    let answered = 0;

    const workspace = $("examWorkspace");

    currentExam.forEach((question, index) => {
        const card = workspace.querySelector(
            `[data-question-id="${question.id}"]`
        );

        if (!card) return;

        const selected = card.querySelector("input:checked");

        const chosen = selected
            ? Number(selected.value)
            : null;

        const isCorrect = chosen === Number(question.answer);

        if (selected) answered++;
        if (isCorrect) correct++;

        const correctIndex = Number(question.answer);

        showFeedback(
            card,
            isCorrect,
            `${String.fromCharCode(65 + correctIndex)}. ${question.options[correctIndex]}`,
            question.explanation
        );

        card.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });
    });

    const percentage = Math.round(
        correct / currentExam.length * 100
    );

    const result = document.createElement("div");

    result.className = "exam-result";

    const title = document.createElement("h3");

    title.textContent = "Kết quả bài kiểm tra";

    const score = document.createElement("p");

    score.textContent =
        `Em trả lời đúng ${correct}/${currentExam.length} câu.`;

    const percent = document.createElement("strong");

    percent.textContent = `${percentage}%`;

    const answeredText = document.createElement("p");

    answeredText.textContent =
        `Đã trả lời: ${answered}/${currentExam.length} câu.`;

    result.append(title, score, percent, answeredText);

    workspace.appendChild(result);

    const config = SUBJECTS[$("examSubject").value];

    if ($(config.score)) {
        $(config.score).textContent =
            `Đề thi: ${correct}/${currentExam.length} câu đúng.`;
    }

    updateProgress(
        $("examSubject").value,
        correct,
        currentExam.length
    );

    showToast("Đã chấm xong đề thi!");
}


/* =====================================================
   16. KẾT NỐI FORM TẠO ĐỀ
===================================================== */

function setupExamForm() {
    const form = $("examForm");

    if (!form) return;

    const mainInput = $("mainCount");
    const createdInput = $("createdCount");
    const totalDisplay = $("examTotal");

    function updateTotal() {
        const main = Math.max(0, Number(mainInput.value) || 0);
        const created = Math.max(0, Number(createdInput.value) || 0);

        const total = main + created;

        if (total > 20) {
            totalDisplay.textContent = `${total} / 20 câu - Quá giới hạn`;
        } else {
            totalDisplay.textContent = `${total} / 20 câu`;
        }
    }

    mainInput.addEventListener("input", updateTotal);
    createdInput.addEventListener("input", updateTotal);

    updateTotal();

    form.addEventListener("submit", event => {
        event.preventDefault();

        const subject = $("examSubject").value;
        const difficulty = $("examDifficulty").value;

        const mainCount = Number(mainInput.value);
        const createdCount = Number(createdInput.value);

        const time = Number($("examTime").value);

        const questions = window.createCustomExam(
            subject,
            mainCount,
            createdCount,
            difficulty
        );

        if (!questions.length) {
            if (mainCount + createdCount === 0) {
                showToast("Em hãy chọn ít nhất một câu hỏi!");
            }

            return;
        }

        currentExam = questions;
        examSubmitted = false;

        renderExam(currentExam);
        startExamTimer(time);

        $("examWorkspace").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        showToast("Đã tạo đề thi thành công!");
    });
}


/* =====================================================
   17. KẾT NỐI AI CHẤM TỰ LUẬN
===================================================== */

function setupAIForm() {
    const form = $("aiForm");

    if (!form) return;

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const subject = $("aiSubject").value;
        const question = $("aiQuestion").value.trim();
        const answer = $("aiAnswer").value.trim();

        const resultBox = $("aiResult");
        const button = form.querySelector(
            'button[type="submit"]'
        );

        if (!question || !answer) {
            showToast("Em hãy nhập đề bài và bài làm!");
            return;
        }

        if (AI_API_URL.includes("YOUR-VERCEL-PROJECT")) {
            resultBox.textContent =
                "Chưa cấu hình địa chỉ API Vercel. Hãy cập nhật AI_API_URL trong script.js.";

            return;
        }

        button.disabled = true;
        button.textContent = "Đang đánh giá...";

        resultBox.textContent =
            "AI đang đọc và đánh giá bài làm của em...";

        try {
            const response = await fetch(AI_API_URL, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    subject,
                    question,
                    answer
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Không thể kết nối AI."
                );
            }

            resultBox.textContent = data.result;

        } catch (error) {
            console.error("AI error:", error);

            resultBox.textContent =
                "Không thể đánh giá bài làm: " + error.message;

        } finally {
            button.disabled = false;
            button.textContent = "🤖 Đánh giá bài làm";
        }
    });
}


/* =====================================================
   18. KHỞI ĐỘNG WEBSITE
===================================================== */

function initStudyHub() {
    if (!window.QUESTION_BANK) {
        console.error(
            "Không tìm thấy QUESTION_BANK. Kiểm tra tên và đường dẫn questions.js."
        );

        showToast("Không tải được ngân hàng câu hỏi!");

        return;
    }

    renderSubject("k");
    renderSubject("s");

    renderProgress();

    setupExamForm();
    setupAIForm();

    console.log("StudyHub 6 đã khởi chạy thành công!");
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initStudyHub
    );
} else {
    initStudyHub();
}

