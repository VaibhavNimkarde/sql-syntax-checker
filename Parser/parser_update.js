/**
 * MODULE: UPDATE STATEMENTS
 * parser_update.js
 * 
 * Handles modifying existing data:
 * UPDATE table SET col1 = val1 WHERE id = 1;
 */

Object.assign(Parser.prototype, {

    parseUpdate() {
        // 1. Eat "UPDATE"
        this.eatKeyword('UPDATE');

        // 2. Parse Table Name
        this.parseIdentifier();

        // 3. Eat "SET"
        this.eatKeyword('SET');

        // 4. Parse Assignments: col1 = val1, col2 = val2
        this.parseAssignmentList();

        // 5. Optional: WHERE Clause
        if (this.matchesKeyword('WHERE')) {
            this.eatKeyword('WHERE');
            this.parseCondition(); // defined in parser_expressions.js
        }
    },

    // Helper: Parses "col = val, col2 = val2"
    parseAssignmentList() {
        this.parseAssignment();
        while (this.currentToken.value === ',') {
            this.eat(TokenType.PUNCTUATION);
            this.parseAssignment();
        }
    },

    // Helper: Parses "col = val"
    parseAssignment() {
        this.parseIdentifier();       // Column
        this.eat(TokenType.OPERATOR); // =
        this.parseExpression();       // Value
    }
});
