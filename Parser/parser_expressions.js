/**
 * TEAM MEMBER 4: THE LOGIC EXPERT
 * parser_expressions.js
 * 
 * This file handles "Expressions" - the math and logic of SQL.
 * It calculates things like:
 * 1. Conditions: (age > 18 AND name = 'John')
 * 2. Math: (salary * 1.1)
 * 3. Lists: (1, 2, 3)
 */

Object.assign(Parser.prototype, {

    // --- Parsing Conditions (WHERE Clauses) ---

    // Example: age > 18 AND city = 'NY'
    parseCondition() {
        // Parse the left side (age > 18)
        this.parseExpression();

        // Check if there is an AND/OR connecting to more logic
        while (this.matchesKeyword('AND') || this.matchesKeyword('OR')) {
            const operator = this.currentToken.value;
            this.eatKeyword(operator); // Eat AND/OR
            this.parseExpression();    // Parse the right side
        }
    },

    // --- Parsing Expressions (Math & Comparisons) ---

    // Example: 5 + 10,  col1 = col2
    parseExpression() {
        // 1. Recursive: Handle parenthesis first ((1+2))
        if (this.currentToken.value === '(') {
            this.eat(TokenType.PUNCTUATION);
            this.parseCondition(); // Allows complex logic inside ()
            this.eat(TokenType.PUNCTUATION);
            return; // We are done with this group
        }

        // 2. Parse the "Item" (Number, String, Column Name)
        this.parseAtom();

        // 3. Check if there is an Operator following it (+, -, =, >)
        // We use a specific set of operators
        while (this.isOperator()) {
            this.eat(TokenType.OPERATOR); // Eat the operator
            this.parseExpression();       // Parse the next part
        }
    },

    // --- Helper for "Atoms" (Basic Values) ---
    parseAtom() {
        // Is it a Column Name?
        if (this.currentToken.type === TokenType.IDENTIFIER) {
            this.advance();
        }
        // Is it a Text String ('Apple')?
        else if (this.currentToken.type === TokenType.LITERAL_STRING) {
            this.advance();
        }
        // Is it a Number (123)?
        else if (this.currentToken.type === TokenType.LITERAL_NUMBER) {
            this.advance();
        }
        // Is it a Value Keyword (NULL, TRUE)?
        else if (this.matchesKeyword('NULL') || this.matchesKeyword('TRUE')) {
            this.advance();
        }
        else {
            throw this.error(`Expected a value, but found '${this.currentToken.value}'`);
        }
    },

    // --- Helper for List of Values ---
    // Example: (1, 2, 3) for IN (...)
    parseExpressionList() {
        this.parseExpression(); // Parse first item

        // While there is a comma, keep parsing items
        while (this.currentToken.value === ',') {
            this.eat(TokenType.PUNCTUATION);
            this.parseExpression();
        }
    },

    // Helper: Is the current token an operator?
    isOperator() {
        return this.currentToken.type === TokenType.OPERATOR ||
            this.matchesKeyword('IS') ||
            this.matchesKeyword('LIKE') ||
            this.matchesKeyword('IN');
    }
});
