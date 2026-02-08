/**
 * MODULE: DELETE STATEMENTS
 * parser_delete.js
 * 
 * Handles removing data:
 * DELETE FROM table WHERE id = 1;
 */

Object.assign(Parser.prototype, {

    parseDelete() {
        // 1. Eat "DELETE"
        this.eatKeyword('DELETE');

        // 2. Optional "FROM"
        if (this.matchesKeyword('FROM')) {
            this.eatKeyword('FROM');
        }

        // 3. Parse Table Name
        this.parseIdentifier();

        // 4. Optional: WHERE Clause
        if (this.matchesKeyword('WHERE')) {
            this.eatKeyword('WHERE');
            this.parseCondition();
        }
    }
});
