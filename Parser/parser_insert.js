/**
 * MODULE: INSERT STATEMENTS
 * parser_insert.js
 * 
 * Handles adding new data:
 * INSERT INTO table (col1, col2) VALUES (val1, val2);
 */

Object.assign(Parser.prototype, {

    parseInsert() {
        // 1. Eat "INSERT INTO"
        this.eatKeyword('INSERT');
        this.eatKeyword('INTO');

        // 2. Parse Table Name (e.g., users)
        this.parseIdentifier();

        // 3. Optional: Column List (name, age)
        if (this.currentToken.value === '(') {
            this.eat(TokenType.PUNCTUATION);
            this.parseIdentifierList();
            this.eat(TokenType.PUNCTUATION);
        }

        // 4. Eat "VALUES"
        this.eatKeyword('VALUES');

        // 5. Parse Value List: (1, 'Bob'), (2, 'Alice')
        // At least one set of parenthesis is required.
        do {
            this.eat(TokenType.PUNCTUATION); // (
            this.parseExpressionList();      // defined in parser_expressions.js
            this.eat(TokenType.PUNCTUATION); // )

            // If there is a comma, we expect another set of values
            if (this.currentToken.value === ',') {
                this.eat(TokenType.PUNCTUATION);
            } else {
                break; // No comma? Done.
            }
        } while (true);
    },

    // Helper: Parses "a, b, c"
    parseIdentifierList() {
        this.parseIdentifier();
        while (this.currentToken.value === ',') {
            this.eat(TokenType.PUNCTUATION);
            this.parseIdentifier();
        }
    }
});
