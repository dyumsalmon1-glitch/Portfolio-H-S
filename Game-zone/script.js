/* =========================================
   GAMEZONE — ALL 8 GAMES
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("gameModal");
    const gameTitle = document.getElementById("gameTitle");
    const gameArea = document.getElementById("gameArea");
    const gameControls = document.getElementById("gameControls");
    const gameStatus = document.getElementById("gameStatus");
    const closeGame = document.getElementById("closeGame");

    let cleanupGame = null;


    /* =========================================
       SEARCH
    ========================================= */

    const cards = document.querySelectorAll(".game-card");
    const search = document.getElementById("searchInput");
    const categories = document.querySelectorAll(".category");
    const noResults = document.getElementById("noResults");

    let selectedCategory = "all";

    function filterGames() {

        const text = search.value.toLowerCase().trim();

        let count = 0;

        cards.forEach(card => {

            const name = card.dataset.name.toLowerCase();
            const category = card.dataset.category;

            const matchName = name.includes(text);
            const matchCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            if (matchName && matchCategory) {

                card.style.display = "";

                count++;

            } else {

                card.style.display = "none";

            }

        });

        noResults.style.display =
            count === 0 ? "block" : "none";
    }

    search.addEventListener("input", filterGames);

    categories.forEach(button => {

        button.addEventListener("click", () => {

            categories.forEach(b =>
                b.classList.remove("active")
            );

            button.classList.add("active");

            selectedCategory =
                button.dataset.category;

            filterGames();

        });

    });


    /* =========================================
       MOBILE MENU
    ========================================= */

    const menuButton =
        document.getElementById("menuButton");

    const mobileMenu =
        document.getElementById("mobileMenu");

    menuButton.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });

    });


    /* =========================================
       OPEN GAME
    ========================================= */

    document.querySelectorAll(".play-button")
        .forEach(button => {

        button.addEventListener("click", () => {

            const card =
                button.closest(".game-card");

            const game =
                card.dataset.game;

            openGame(game);

        });

    });


    document.querySelector(".racing-button")
        .addEventListener("click", () => {

            openGame("racing");

        });


    function openGame(game) {

        if (cleanupGame) {
            cleanupGame();
            cleanupGame = null;
        }

        gameArea.innerHTML = "";
        gameControls.innerHTML = "";

        modal.classList.add("active");

        document.body.style.overflow = "hidden";

        const games = {

            snake: ["🐍 Snake", startSnake],
            tetris: ["🧱 Tetris", startTetris],
            "2048": ["🔢 2048", start2048],
            tictactoe: ["❌⭕ Крестики-нолики", startTicTacToe],
            rps: ["✊ Камень, ножницы, бумага", startRPS],
            memory: ["🧠 Memory Cards", startMemory],
            aim: ["🎯 Aim Trainer", startAim],
            racing: ["🏎️ Cyber Racing", startRacing]

        };

        const selected = games[game];

        gameTitle.textContent = selected[0];

        cleanupGame = selected[1]();

    }


    /* =========================================
       CLOSE
    ========================================= */

    closeGame.addEventListener("click", closeCurrentGame);

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeCurrentGame();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" &&
            modal.classList.contains("active")) {

            closeCurrentGame();

        }

    });


    function closeCurrentGame() {

        if (cleanupGame) {
            cleanupGame();
            cleanupGame = null;
        }

        modal.classList.remove("active");

        document.body.style.overflow = "";

        gameArea.innerHTML = "";
        gameControls.innerHTML = "";

    }


    /* =========================================
       HELPERS
    ========================================= */

    function button(text, callback) {

        const btn =
            document.createElement("button");

        btn.className = "game-control-btn";

        btn.textContent = text;

        btn.addEventListener("click", callback);

        gameControls.appendChild(btn);

        return btn;

    }

    function setStatus(text) {
        gameStatus.textContent = text;
    }


    /* =========================================
       1. SNAKE
    ========================================= */

    function startSnake() {

        gameArea.innerHTML =
            `<canvas class="snake-board"
                     width="400"
                     height="400"></canvas>`;

        const canvas =
            gameArea.querySelector("canvas");

        const ctx = canvas.getContext("2d");

        const size = 20;

        let snake;
        let food;
        let direction;
        let nextDirection;
        let score;
        let timer;
        let running = true;

        function reset() {

            snake = [
                {x: 10, y: 10},
                {x: 9, y: 10},
                {x: 8, y: 10}
            ];

            food = randomFood();

            direction = {x: 1, y: 0};
            nextDirection = direction;

            score = 0;

            setStatus("Очки: 0");

        }

        function randomFood() {

            let item;

            do {

                item = {
                    x: Math.floor(Math.random() * 20),
                    y: Math.floor(Math.random() * 20)
                };

            } while (
                snake &&
                snake.some(
                    s => s.x === item.x &&
                         s.y === item.y
                )
            );

            return item;

        }

        function draw() {

            ctx.fillStyle = "#05050b";
            ctx.fillRect(0,0,400,400);

            ctx.strokeStyle =
                "rgba(0,245,255,.04)";

            for(let i=0;i<=20;i++){

                ctx.beginPath();
                ctx.moveTo(i*size,0);
                ctx.lineTo(i*size,400);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(0,i*size);
                ctx.lineTo(400,i*size);
                ctx.stroke();

            }

            ctx.fillStyle = "#ff00c8";

            ctx.beginPath();

            ctx.arc(
                food.x*size+10,
                food.y*size+10,
                7,
                0,
                Math.PI*2
            );

            ctx.fill();

            snake.forEach((part,index) => {

                ctx.fillStyle =
                    index === 0
                    ? "#00f5ff"
                    : "#087f86";

                ctx.fillRect(
                    part.x*size+2,
                    part.y*size+2,
                    size-4,
                    size-4
                );

            });

        }

        function update() {

            if(!running) return;

            direction = nextDirection;

            const head = {
                x: snake[0].x + direction.x,
                y: snake[0].y + direction.y
            };

            if(
                head.x < 0 ||
                head.x >= 20 ||
                head.y < 0 ||
                head.y >= 20 ||
                snake.some(
                    s => s.x === head.x &&
                         s.y === head.y
                )
            ){

                running = false;

                setStatus(
                    `GAME OVER — Очки: ${score}`
                );

                return;

            }

            snake.unshift(head);

            if(
                head.x === food.x &&
                head.y === food.y
            ){

                score++;

                food = randomFood();

                setStatus(`Очки: ${score}`);

            } else {

                snake.pop();

            }

            draw();

        }

        function keyHandler(event) {

            const key = event.key;

            if(key === "ArrowUp" && direction.y !== 1)
                nextDirection = {x:0,y:-1};

            if(key === "ArrowDown" && direction.y !== -1)
                nextDirection = {x:0,y:1};

            if(key === "ArrowLeft" && direction.x !== 1)
                nextDirection = {x:-1,y:0};

            if(key === "ArrowRight" && direction.x !== -1)
                nextDirection = {x:1,y:0};

        }

        document.addEventListener(
            "keydown",
            keyHandler
        );

        button("↻ RESTART", () => {

            reset();

            running = true;

        });

        reset();

        draw();

        timer = setInterval(update,110);

        return () => {

            clearInterval(timer);

            document.removeEventListener(
                "keydown",
                keyHandler
            );

        };

    }


    /* =========================================
       2. TETRIS
    ========================================= */

    function startTetris() {

        const boardElement =
            document.createElement("div");

        boardElement.className =
            "tetris-board";

        gameArea.appendChild(boardElement);

        const W = 10;
        const H = 20;

        let board;
        let piece;
        let score = 0;
        let timer;

        const shapes = [

            [[1,1,1,1]],

            [
                [1,1],
                [1,1]
            ],

            [
                [0,1,0],
                [1,1,1]
            ],

            [
                [1,1,0],
                [0,1,1]
            ],

            [
                [0,1,1],
                [1,1,0]
            ],

            [
                [1,0,0],
                [1,1,1]
            ],

            [
                [0,0,1],
                [1,1,1]
            ]

        ];

        function reset() {

            board =
                Array.from(
                    {length:H},
                    () => Array(W).fill(0)
                );

            score = 0;

            newPiece();

            setStatus("Очки: 0");

            draw();

        }

        function newPiece() {

            const shape =
                shapes[
                    Math.floor(
                        Math.random() * shapes.length
                    )
                ];

            piece = {

                shape:
                    shape.map(row => [...row]),

                x: 3,

                y: 0

            };

            if(collision()) {

                reset();

            }

        }

        function collision() {

            return piece.shape.some(
                (row,y) =>
                    row.some(
                        (value,x) =>
                            value &&
                            (
                                piece.y+y >= H ||
                                piece.x+x < 0 ||
                                piece.x+x >= W ||
                                (
                                    piece.y+y >= 0 &&
                                    board[piece.y+y][piece.x+x]
                                )
                            )
                    )
            );

        }

        function merge() {

            piece.shape.forEach(
                (row,y) => {

                    row.forEach(
                        (value,x) => {

                            if(value &&
                               piece.y+y >= 0) {

                                board[
                                    piece.y+y
                                ][
                                    piece.x+x
                                ] = 1;

                            }

                        }
                    );

                }
            );

        }

        function clearLines() {

            for(let y=H-1;y>=0;y--) {

                if(board[y].every(Boolean)) {

                    board.splice(y,1);

                    board.unshift(
                        Array(W).fill(0)
                    );

                    score += 100;

                    y++;

                }

            }

        }

        function move(dx) {

            piece.x += dx;

            if(collision())
                piece.x -= dx;

            draw();

        }

        function rotate() {

            const old =
                piece.shape;

            const rotated =
                old[0].map(
                    (_,i) =>
                        old.map(
                            row =>
                                row[i]
                        ).reverse()
                );

            piece.shape = rotated;

            if(collision())
                piece.shape = old;

            draw();

        }

        function drop() {

            piece.y++;

            if(collision()) {

                piece.y--;

                merge();

                clearLines();

                newPiece();

            }

            setStatus(`Очки: ${score}`);

            draw();

        }

        function draw() {

            boardElement.innerHTML = "";

            const copy =
                board.map(row => [...row]);

            piece.shape.forEach(
                (row,y) =>
                    row.forEach(
                        (value,x) => {

                            if(value &&
                               piece.y+y >= 0 &&
                               piece.y+y < H) {

                                copy[
                                    piece.y+y
                                ][
                                    piece.x+x
                                ] = 1;

                            }

                        }
                    )
            );

            copy.forEach(row => {

                row.forEach(value => {

                    const cell =
                        document.createElement("div");

                    cell.className =
                        "tetris-cell";

                    if(value) {

                        cell.style.background =
                            "#00f5ff";

                        cell.style.boxShadow =
                            "0 0 8px #00f5ff";

                    }

                    boardElement.appendChild(cell);

                });

            });

        }

        function keyHandler(event) {

            if(event.key === "ArrowLeft")
                move(-1);

            if(event.key === "ArrowRight")
                move(1);

            if(event.key === "ArrowDown")
                drop();

            if(event.key === "ArrowUp")
                rotate();

        }

        document.addEventListener(
            "keydown",
            keyHandler
        );

        button("←", () => move(-1));
        button("↻", rotate);
        button("→", () => move(1));
        button("↓", drop);

        button("RESTART", reset);

        reset();

        timer =
            setInterval(drop,600);

        return () => {

            clearInterval(timer);

            document.removeEventListener(
                "keydown",
                keyHandler
            );

        };

    }


    /* =========================================
       3. 2048
    ========================================= */

    function start2048() {

        const boardElement =
            document.createElement("div");

        boardElement.className =
            "board2048";

        gameArea.appendChild(boardElement);

        let board;
        let score;

        function reset() {

            board =
                Array(16).fill(0);

            score = 0;

            addTile();
            addTile();

            draw();

        }

        function addTile() {

            const empty =
                board
                    .map((v,i) => v === 0 ? i : null)
                    .filter(v => v !== null);

            if(!empty.length)
                return;

            const index =
                empty[
                    Math.floor(
                        Math.random()*empty.length
                    )
                ];

            board[index] =
                Math.random() < .9 ? 2 : 4;

        }

        function move(direction) {

            let changed = false;

            function slide(row) {

                const values =
                    row.filter(v => v !== 0);

                for(let i=0;i<values.length-1;i++) {

                    if(values[i] === values[i+1]) {

                        values[i] *= 2;

                        score += values[i];

                        values.splice(i+1,1);

                    }

                }

                while(values.length < 4)
                    values.push(0);

                return values;

            }

            let rows = [];

            for(let i=0;i<4;i++) {

                rows.push(
                    board.slice(i*4,i*4+4)
                );

            }

            if(direction === "left") {

                rows =
                    rows.map(slide);

            }

            if(direction === "right") {

                rows =
                    rows.map(row =>
                        slide([...row].reverse())
                            .reverse()
                    );

            }

            if(direction === "up") {

                for(let x=0;x<4;x++) {

                    const col =
                        rows.map(row => row[x]);

                    const newCol = slide(col);

                    for(let y=0;y<4;y++)
                        rows[y][x] = newCol[y];

                }

            }

            if(direction === "down") {

                for(let x=0;x<4;x++) {

                    const col =
                        rows.map(row => row[x]);

                    const newCol =
                        slide([...col].reverse())
                            .reverse();

                    for(let y=0;y<4;y++)
                        rows[y][x] = newCol[y];

                }

            }

            const newBoard =
                rows.flat();

            changed =
                newBoard.some(
                    (v,i) => v !== board[i]
                );

            if(changed) {

                board = newBoard;

                addTile();

                draw();

            }

        }

        function draw() {

            boardElement.innerHTML = "";

            board.forEach(value => {

                const tile =
                    document.createElement("div");

                tile.className =
                    "tile2048";

                tile.textContent =
                    value || "";

                if(value) {

                    tile.style.color =
                        value >= 128
                        ? "#001014"
                        : "#ffffff";

                    tile.style.background =
                        value >= 2048
                        ? "#ff00c8"
                        : value >= 128
                        ? "#00f5ff"
                        : "#25253c";

                }

                boardElement.appendChild(tile);

            });

            setStatus(`Очки: ${score}`);

        }

        function keyHandler(event) {

            const map = {

                ArrowLeft:"left",
                ArrowRight:"right",
                ArrowUp:"up",
                ArrowDown:"down"

            };

            if(map[event.key]) {

                event.preventDefault();

                move(map[event.key]);

            }

        }

        document.addEventListener(
            "keydown",
            keyHandler
        );

        button("←", () => move("left"));
        button("↑", () => move("up"));
        button("↓", () => move("down"));
        button("→", () => move("right"));

        button("RESTART", reset);

        reset();

        return () => {

            document.removeEventListener(
                "keydown",
                keyHandler
            );

        };

    }


    /* =========================================
       4. TIC TAC TOE
    ========================================= */

    function startTicTacToe() {

        const boardElement =
            document.createElement("div");

        boardElement.className =
            "ttt-board";

        gameArea.appendChild(boardElement);

        let board =
            Array(9).fill("");

        let gameOver = false;

        function draw() {

            boardElement.innerHTML = "";

            board.forEach((value,index) => {

                const cell =
                    document.createElement("button");

                cell.className =
                    "ttt-cell";

                cell.textContent = value;

                cell.addEventListener(
                    "click",
                    () => playerMove(index)
                );

                boardElement.appendChild(cell);

            });

        }

        function winner(b) {

            const wins = [

                [0,1,2],
                [3,4,5],
                [6,7,8],

                [0,3,6],
                [1,4,7],
                [2,5,8],

                [0,4,8],
                [2,4,6]

            ];

            for(const combo of wins) {

                const [a,b2,c] = combo;

                if(
                    b[a] &&
                    b[a] === b[b2] &&
                    b[a] === b[c]
                ) {

                    return b[a];

                }

            }

            return null;

        }

        function playerMove(index) {

            if(gameOver || board[index])
                return;

            board[index] = "X";

            if(winner(board)) {

                gameOver = true;

                setStatus("🏆 Ты победил!");

                draw();

                return;

            }

            if(!board.includes("")) {

                gameOver = true;

                setStatus("Ничья!");

                draw();

                return;

            }

            computerMove();

            draw();

        }

        function computerMove() {

            const empty =
                board
                    .map((v,i) => !v ? i : null)
                    .filter(v => v !== null);

            if(!empty.length)
                return;

            const index =
                empty[
                    Math.floor(
                        Math.random()*empty.length
                    )
                ];

            board[index] = "O";

            if(winner(board)) {

                gameOver = true;

                setStatus("🤖 Компьютер победил!");

            }

        }

        button("RESTART", () => {

            board = Array(9).fill("");

            gameOver = false;

            setStatus("Твой ход — X");

            draw();

        });

        setStatus("Твой ход — X");

        draw();

        return () => {};

    }


    /* =========================================
       5. ROCK PAPER SCISSORS
    ========================================= */

    function startRPS() {

        const wrapper =
            document.createElement("div");

        wrapper.className =
            "rps-game";

        wrapper.innerHTML = `

            <div class="rps-choices">

                <button class="rps-choice"
                        data-choice="rock">
                    ✊
                </button>

                <button class="rps-choice"
                        data-choice="paper">
                    ✋
                </button>

                <button class="rps-choice"
                        data-choice="scissors">
                    ✌️
                </button>

            </div>

            <div class="rps-result">
                Выбери вариант
            </div>
        `;

        gameArea.appendChild(wrapper);

        const result =
            wrapper.querySelector(".rps-result");

        const names = {

            rock:"✊ Камень",
            paper:"✋ Бумага",
            scissors:"✌️ Ножницы"

        };

        function play(player) {

            const choices =
                ["rock","paper","scissors"];

            const computer =
                choices[
                    Math.floor(
                        Math.random()*3
                    )
                ];

            let message;

            if(player === computer) {

                message = "Ничья!";

            } else if(

                (player === "rock" &&
                 computer === "scissors") ||

                (player === "paper" &&
                 computer === "rock") ||

                (player === "scissors" &&
                 computer === "paper")

            ) {

                message = "🏆 Ты победил!";

            } else {

                message = "🤖 Компьютер победил!";

            }

            result.innerHTML = `

                <p>${names[player]}</p>

                <p>VS</p>

                <p>${names[computer]}</p>

                <br>

                <strong>${message}</strong>

            `;

            setStatus(message);

        }

        wrapper
            .querySelectorAll(".rps-choice")
            .forEach(btn => {

                btn.addEventListener(
                    "click",
                    () => play(btn.dataset.choice)
                );

            });

        return () => {};

    }


    /* =========================================
       6. MEMORY CARDS
    ========================================= */

    function startMemory() {

        const boardElement =
            document.createElement("div");

        boardElement.className =
            "memory-board";

        gameArea.appendChild(boardElement);

        const symbols = [
            "🚗","🚗",
            "🎮","🎮",
            "⚡","⚡",
            "🏆","🏆",
            "🐍","🐍",
            "🎯","🎯",
            "🔥","🔥",
            "🚀","🚀"
        ];

        let cards = symbols
            .sort(() => Math.random() - .5);

        let flipped = [];
        let matched = 0;
        let locked = false;

        function draw() {

            boardElement.innerHTML = "";

            cards.forEach((symbol,index) => {

                const card =
                    document.createElement("button");

                card.className =
                    "memory-card";

                card.textContent = symbol;

                card.dataset.index = index;

                card.addEventListener(
                    "click",
                    () => flip(card,index)
                );

                boardElement.appendChild(card);

            });

        }

        function flip(card,index) {

            if(
                locked ||
                flipped.some(
                    item => item.index === index
                ) ||
                card.classList.contains("matched")
            )
                return;

            card.classList.add("flipped");

            flipped.push({
                card,
                index,
                symbol: cards[index]
            });

            if(flipped.length === 2)
                check();

        }

        function check() {

            locked = true;

            const [a,b] = flipped;

            if(a.symbol === b.symbol) {

                a.card.classList.add("matched");
                b.card.classList.add("matched");

                matched++;

                flipped = [];

                locked = false;

                setStatus(
                    `Пары: ${matched}/8`
                );

                if(matched === 8) {

                    setStatus(
                        "🏆 Все пары найдены!"
                    );

                }

            } else {

                setTimeout(() => {

                    a.card.classList.remove("flipped");
                    b.card.classList.remove("flipped");

                    flipped = [];

                    locked = false;

                },700);

            }

        }

        button("RESTART", () => {

            cards =
                symbols.sort(
                    () => Math.random() - .5
                );

            flipped = [];
            matched = 0;
            locked = false;

            setStatus("Найди все пары");

            draw();

        });

        setStatus("Найди все пары");

        draw();

        return () => {};

    }


    /* =========================================
       7. AIM TRAINER
    ========================================= */

    function startAim() {

        const board =
            document.createElement("div");

        board.className =
            "aim-board";

        gameArea.appendChild(board);

        let score = 0;
        let time = 30;
        let target;
        let timer;

        function createTarget() {

            if(target)
                target.remove();

            target =
                document.createElement("div");

            target.className = "target";

            const maxX =
                board.clientWidth - 55;

            const maxY =
                board.clientHeight - 55;

            target.style.left =
                Math.random()*maxX + "px";

            target.style.top =
                Math.random()*maxY + "px";

            target.addEventListener(
                "click",
                hit
            );

            board.appendChild(target);

        }

        function hit() {

            score++;

            setStatus(
                `Попаданий: ${score} | Время: ${time}`
            );

            createTarget();

        }

        function start() {

            score = 0;
            time = 30;

            createTarget();

            clearInterval(timer);

            timer =
                setInterval(() => {

                    time--;

                    setStatus(
                        `Попаданий: ${score} | Время: ${time}`
                    );

                    if(time <= 0) {

                        clearInterval(timer);

                        if(target)
                            target.remove();

                        setStatus(
                            `🏆 Время вышло! Попаданий: ${score}`
                        );

                    }

                },1000);

        }

        button("START", start);

        button("RESTART", start);

        setStatus(
            "Нажми START и попадай по мишеням"
        );

        return () => {

            clearInterval(timer);

        };

    }


    /* =========================================
       8. CYBER RACING
    ========================================= */

    function startRacing() {

        const board =
            document.createElement("div");

        board.className =
            "race-board";

        gameArea.appendChild(board);

        const player =
            document.createElement("div");

        player.className =
            "player-car";

        board.appendChild(player);

        let x = 185;
        let score = 0;
        let running = true;
        let enemies = [];
        let speed = 4;

        const keys = {};

        function positionPlayer() {

            x = Math.max(
                5,
                Math.min(
                    board.clientWidth - 55,
                    x
                )
            );

            player.style.left = x + "px";

        }

        function keyDown(event) {

            keys[event.key] = true;

        }

        function keyUp(event) {

            keys[event.key] = false;

        }

        document.addEventListener(
            "keydown",
            keyDown
        );

        document.addEventListener(
            "keyup",
            keyUp
        );

        function createEnemy() {

            const enemy =
                document.createElement("div");

            enemy.className =
                "enemy-car";

            const enemyX =
                Math.random() *
                (board.clientWidth - 55);

            enemy.style.left =
                enemyX + "px";

            enemy.style.top =
                "-90px";

            board.appendChild(enemy);

            enemies.push({
                element: enemy,
                y: -90,
                x: enemyX
            });

        }

        let spawnTimer = 0;

        function collision(a,b) {

            return !(
                a.x + 50 < b.x ||
                a.x > b.x + 50 ||
                455 < b.y ||
                370 > b.y + 85
            );

        }

        function loop() {

            if(!running)
                return;

            if(keys["ArrowLeft"] ||
               keys["a"] ||
               keys["A"])
                x -= 6;

            if(keys["ArrowRight"] ||
               keys["d"] ||
               keys["D"])
                x += 6;

            positionPlayer();

            spawnTimer++;

            if(spawnTimer > 65) {

                spawnTimer = 0;

                createEnemy();

            }

            enemies.forEach((enemy,index) => {

                enemy.y += speed;

                enemy.element.style.top =
                    enemy.y + "px";

                const playerBox = {
                    x,
                    y: board.clientHeight - 110
                };

                const enemyBox = {
                    x: enemy.x,
                    y: enemy.y
                };

                if(
                    Math.abs(
                        playerBox.x - enemyBox.x
                    ) < 45 &&
                    Math.abs(
                        playerBox.y - enemyBox.y
                    ) < 80
                ) {

                    running = false;

                    setStatus(
                        `💥 Авария! Очки: ${score}`
                    );

                }

                if(enemy.y > board.clientHeight) {

                    enemy.element.remove();

                    enemies.splice(index,1);

                    score++;

                    speed =
                        Math.min(
                            9,
                            4 + score / 25
                        );

                    setStatus(
                        `🏎️ Очки: ${score}`
                    );

                }

            });

            if(running)
                requestAnimationFrame(loop);

        }

        button("←", () => {
            x -= 30;
            positionPlayer();
        });

        button("→", () => {
            x += 30;
            positionPlayer();
        });

        button("RESTART", () => {

            enemies.forEach(
                e => e.element.remove()
            );

            enemies = [];

            x = 185;

            score = 0;

            speed = 4;

            running = true;

            positionPlayer();

            setStatus("🏎️ Гонка началась!");

            requestAnimationFrame(loop);

        });

        positionPlayer();

        setStatus(
            "Используй ← → или A / D"
        );

        requestAnimationFrame(loop);

        return () => {

            running = false;

            document.removeEventListener(
                "keydown",
                keyDown
            );

            document.removeEventListener(
                "keyup",
                keyUp
            );

            enemies.forEach(
                e => e.element.remove()
            );

        };

    }

});