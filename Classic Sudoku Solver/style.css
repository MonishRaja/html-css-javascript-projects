@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root {
    --obsidian: #101114;
    --ember: #E04436;
    --ember-dark: #B92F26;
    --ash: #92969F;
    --ash-light: #C5C8CE;

    --panel: #191A1F;
    --cell: #202126;
    --cell-hover: #303138;
    --border: #555861;

    --success: #376B55;
    --success-light: #78C69A;

    --backtrack: #71343A;
    --danger: #E65B61;

    --text: #F1F1F3;
    --muted: #92969F;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background: var(--obsidian);
    color: var(--text);
    min-height: 100vh;
    padding: 25px 12px;
}

.container {
    max-width: 650px;
    margin: auto;
}

/* HEADER */

header {
    text-align: center;
    margin-bottom: 30px;
}

header h1 {
    font-size: 36px;
    font-weight: 800;
    letter-spacing: -1px;
}

header h1 span {
    color: var(--ember);
}

header p {
    color: var(--ash);
    font-size: 13px;
    margin-top: 7px;
}

/* MAIN PANEL */

main {
    background: var(--panel);
    border: 1px solid #303138;
    border-radius: 14px;
    padding: 22px;
    box-shadow: 0 15px 45px rgba(0,0,0,0.35);
}

.game-info {
    text-align: center;
    margin-bottom: 22px;
}

.game-info h2 {
    color: var(--text);
    font-size: 21px;
}

.game-info p {
    color: var(--ash);
    font-size: 12px;
    margin-top: 5px;
}

/* DIFFICULTY SELECTOR */

.difficulty {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-bottom: 20px;
}

.difficulty label {
    color: var(--ash-light);
    font-size: 13px;
}

select {
    background: var(--cell);
    color: var(--text);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 10px;
    font-family: inherit;
}

select:focus {
    outline: 1px solid var(--ember);
}

/* SUDOKU BOARD */

.sudoku-board {
    display: grid;
    grid-template-columns: repeat(9, 1fr);
    width: min(100%, 450px);
    aspect-ratio: 1;
    margin: auto;
    border: 2px solid var(--ash);
}

.cell {
    width: 100%;
    min-width: 0;
    aspect-ratio: 1;
    background: var(--cell);
    color: var(--text);
    border: 1px solid #42444B;
    border-radius: 0;
    outline: none;
    padding: 0;
    text-align: center;
    font-family: inherit;
    font-size: clamp(14px, 3.5vw, 22px);
}

.cell:focus {
    background: var(--cell-hover);
    box-shadow: inset 0 0 0 2px var(--ember);
}

.cell.fixed {
    color: var(--ash-light);
    font-weight: 700;
}

.cell:nth-child(3n) {
    border-right: 2px solid var(--ash);
}

.cell:nth-child(9n) {
    border-right: none;
}

.cell:nth-child(n+19):nth-child(-n+27),
.cell:nth-child(n+46):nth-child(-n+54) {
    border-bottom: 2px solid var(--ash);
}

/* SOLVING VISUALIZATION */

.cell.current {
    background: var(--ember) !important;
    color: white !important;
}

.cell.placed {
    background: var(--success) !important;
    color: white !important;
}

.cell.backtrack {
    background: var(--backtrack) !important;
    color: white !important;
}

.cell.invalid {
    background: var(--danger) !important;
    color: white !important;
}

/* ALGORITHM INFO */

.algorithm-info {
    margin-top: 25px;
}

.algorithm-info h3 {
    color: var(--ember);
    font-size: 16px;
    margin-bottom: 12px;
}

.legend {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 15px;
    font-size: 11px;
    color: var(--ash);
}

.legend span {
    display: flex;
    align-items: center;
    gap: 6px;
}

legend i {
    display: inline-block;
    width: 12px;
    height: 12px;
    border-radius: 3px;
}

.current {
    background: var(--ember);
}

.placed {
    background: var(--success);
}

.backtrack {
    background: var(--backtrack);
}

.step-message {
    background: var(--cell);
    border: 1px solid #35363D;
    border-left: 3px solid var(--ember);
    border-radius: 7px;
    padding: 14px;
    margin-top: 15px;
    min-height: 65px;
    font-size: 12px;
    color: var(--ash-light);
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* PROGRESS BAR */

.progress-container {
    height: 6px;
    background: #34353C;
    border-radius: 10px;
    overflow: hidden;
    margin-top: 15px;
}

#progressBar {
    width: 0%;
    height: 100%;
    background: var(--ember);
    transition: width 0.15s;
    box-shadow: 0 0 10px rgba(224,68,54,0.5);
}

.step-count {
    text-align: right;
    color: var(--ash);
    font-size: 11px;
    margin-top: 7px;
}

/* BUTTONS */

.controls,
.step-controls {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin-top: 20px;
}

.step-controls {
    grid-template-columns: repeat(3, 1fr);
    margin-top: 12px;
}

button {
    border: 1px solid transparent;
    border-radius: 6px;
    padding: 12px 8px;
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s ease;
}

button:hover {
    transform: translateY(-2px);
    filter: brightness(1.12);
}

button:disabled {
    opacity: 0.35;
    cursor: not-allowed;
    transform: none;
}

/* PRIMARY BUTTON */

.solve-btn,
.difficulty button {
    background: var(--ember);
    color: white;
}

/* SECONDARY BUTTONS */

.validate-btn {
    background: #34363E;
    color: var(--ash-light);
    border-color: #555861;
}

.example-btn {
    background: #263B32;
    color: var(--success-light);
    border-color: #376B55;
}

.clear-btn {
    background: #492B2E;
    color: #F18C8C;
    border-color: #71343A;
}

/* PLAYBACK BUTTONS */

.step-controls button {
    background: #292A30;
    color: var(--ash-light);
    border-color: #41434B;
}

#playBtn {
    background: var(--ember-dark);
    color: white;
    border-color: var(--ember);
}

/* INSTRUCTIONS */

.instructions {
    background: var(--cell);
    border: 1px solid #35363D;
    border-radius: 8px;
    padding: 17px;
    margin-top: 25px;
}

.instructions h3 {
    color: var(--ember);
    font-size: 14px;
    margin-bottom: 10px;
}

.instructions ul {
    padding-left: 20px;
    color: var(--ash);
    font-size: 11px;
    line-height: 2;
}

/* FOOTER */

footer {
    text-align: center;
    margin-top: 25px;
    color: var(--ash);
    font-size: 10px;
    letter-spacing: 1px;
}

@media(max-width: 480px) {

    main {
        padding: 13px;
    }

    header h1 {
        font-size: 29px;
    }

    .difficulty label {
        width: 100%;
        text-align: center;
    }

    button {
        font-size: 10px;
        padding: 11px 4px;
    }
}
