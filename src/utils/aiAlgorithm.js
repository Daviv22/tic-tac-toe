let aiPrecision = 100; // 100 = Imbatível

export const setAiPercentage = (percentage) => { aiPrecision = percentage; };

const evaluateState = (board, aiSign, humanSign) => {
    if (board.checkForWin()) {
        return board.getLastPlayerSign() === aiSign ? { score: 10 } : { score: -10 };
    }
    if (board.checkForDraw()) return { score: 0 };
    return null;
};

const findBestMove = (moves, isMaximizing) => {
    let bestMoveIdx = 0;
    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score > bestScore) { bestScore = moves[i].score; bestMoveIdx = i; }
        }
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score < bestScore) { bestScore = moves[i].score; bestMoveIdx = i; }
        }
    }
    return moves[bestMoveIdx];
};

const minimax = (board, currentSign, config) => {
    const gameOverState = evaluateState(board, config.aiSign, config.humanSign);
    if (gameOverState) return gameOverState;

    const emptyFields = board.getEmptyFieldsIdx();
    const moves = [];
    const isMaximizing = (currentSign === config.aiSign);

    for (let i = 0; i < emptyFields.length; i++) {
        let move = { index: emptyFields[i] };
        board.setFieldForAiLogic(emptyFields[i], currentSign);

        const nextSign = isMaximizing ? config.humanSign : config.aiSign;
        const result = minimax(board, nextSign, config);
        move.score = result.score;

        board.setFieldForAiLogic(emptyFields[i], null); // limpando com null padrão do seu hook
        moves.push(move);
    }
    return findBestMove(moves, isMaximizing);
};

export const chooseField = (board, aiSign, humanSign) => {
    const randomValue = Math.floor(Math.random() * 101);
    if (randomValue <= aiPrecision) {
        return minimax(board, aiSign, { aiSign, humanSign }).index;
    } else {
        const emptyFieldsIdx = board.getEmptyFieldsIdx();
        const randomIdx = Math.floor(Math.random() * emptyFieldsIdx.length);
        return emptyFieldsIdx[randomIdx];
    }
};