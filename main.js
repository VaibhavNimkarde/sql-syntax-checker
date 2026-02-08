/**
 * main.js
 * Connects the UI to the Lexer and Parser.
 */

document.addEventListener('DOMContentLoaded', () => {
    const inputArea = document.getElementById('sql-input');
    const validateBtn = document.getElementById('validate-btn');
    const clearBtn = document.getElementById('clear-btn');
    const outputSection = document.getElementById('output-section');
    const statusHeader = document.getElementById('status-header');
    const errorDetails = document.getElementById('error-details');
    const suggestionBox = document.getElementById('suggestion-box');

    validateBtn.addEventListener('click', () => {
        const sql = inputArea.value;

        // Reset UI
        outputSection.style.display = 'none';
        outputSection.className = 'output-section';

        try {
            console.log("Starting validation...");

            // 1. Tokenize
            const lexer = new Lexer(sql);
            const tokens = lexer.tokenize();
            console.log("Tokens:", tokens);

            // 2. Parse
            const parser = new Parser(tokens);
            parser.parse();

            // 3. Semantic Analysis (Logic Check)
            const analyzer = new SemanticAnalyzer(tokens);
            analyzer.analyze();

            // 4. Success
            showSuccess("Query is valid!");

        } catch (e) {
            // 4. Error
            console.error(e);
            showError("Syntax Error", e.message, "Check your syntax.");
        }
    });

    clearBtn.addEventListener('click', () => {
        inputArea.value = '';
        outputSection.style.display = 'none';
    });

    function showSuccess(message) {
        outputSection.style.display = 'block';
        outputSection.className = 'output-section success';
        statusHeader.textContent = `✅ ${message}`;
        errorDetails.textContent = '';
        suggestionBox.textContent = '';
        suggestionBox.style.display = 'none';
    }

    function showError(title, message, suggestion) {
        outputSection.style.display = 'block';
        outputSection.className = 'output-section error';
        statusHeader.textContent = `❌ ${title}`;
        errorDetails.textContent = message;

        if (suggestion) {
            suggestionBox.style.display = 'block';
            suggestionBox.textContent = `💡 Suggestion: ${suggestion}`;
        } else {
            suggestionBox.style.display = 'none';
        }
    }
});
