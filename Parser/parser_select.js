/**
 * TEAM MEMBER 2: THE QUERY SPECIALIST
 * parser_select.js
 * 
 * This file handles the "SELECT" statement.
 * It deals with:
 * 1. Selecting columns (SELECT name, age)
 * 2. Picking tables (FROM users)
 * 3. Filtering data (WHERE age > 18)
 * 4. Joining tables (JOIN orders ON ...)
 */

Object.assign(Parser.prototype, {

    // --- The Main SELECT Function ---
    parseSelect() {
        // 1. We expect the word 'SELECT'
        this.eatKeyword('SELECT');

        // 2. Handle 'DISTINCT' (Optional)
        if (this.matchesKeyword('DISTINCT')) {
            this.eatKeyword('DISTINCT');
        }

        // 3. Parse the list of columns (e.g., "id, name")
        this.parseColumnList();

        // 4. We expect the word 'FROM'
        this.eatKeyword('FROM');

        // 5. Parse the table name (e.g., "users")
        this.parseTable();

        // 6. Check for JOINs (Optional lookahead)
        while (this.isJoinStart()) {
            this.parseJoin();
        }

        // 7. Check for WHERE clause (Optional)
        if (this.matchesKeyword('WHERE')) {
            this.eatKeyword('WHERE');
            // parseCondition is defined by Member 4 (Expressions)
            this.parseCondition();
        }

        // 8. Check for GROUP BY (Optional)
        if (this.matchesKeyword('GROUP')) {
            this.eatKeyword('GROUP');
            this.eatKeyword('BY');
            this.parseExpressionList();

            // HAVING comes after GROUP BY
            if (this.matchesKeyword('HAVING')) {
                this.eatKeyword('HAVING');
                this.parseCondition();
            }
        }

        // 9. Check for ORDER BY (Optional)
        if (this.matchesKeyword('ORDER')) {
            this.eatKeyword('ORDER');
            this.eatKeyword('BY');
            this.parseOrderBy();
        }

        // 10. Check for LIMIT (Optional)
        if (this.matchesKeyword('LIMIT')) {
            this.eatKeyword('LIMIT');
            this.parseExpression(); // The limit number (e.g., 10)
        }
    },

    // --- Helpers for SELECT ---

    // Parses a list of columns: "col1, col2, col3"
    parseColumnList() {
        // Check for "SELECT *"
        if (this.currentToken.value === '*') {
            this.advance(); // Eat '*'
            return;
        }

        // Otherwise, parse the first column
        this.parseExpression();

        // If there are commas, keep parsing more columns
        while (this.currentToken.value === ',') {
            this.eat(TokenType.PUNCTUATION); // Eat ','
            this.parseExpression();
        }
    },

    // Parses a table name: "users" or "users AS u"
    parseTable() {
        this.parseIdentifier(); // The table name

        // Optional Alias: "AS u" or just "u"
        if (this.matchesKeyword('AS')) {
            this.eatKeyword('AS');
            this.parseIdentifier();
        } else if (this.currentToken.type === TokenType.IDENTIFIER) {
            // Implicit alias (e.g., "FROM users u")
            this.parseIdentifier();
        }
    },

    // Helper to check if we are starting a JOIN
    isJoinStart() {
        return this.matchesKeyword('JOIN') ||
            this.matchesKeyword('INNER') ||
            this.matchesKeyword('LEFT') ||
            this.matchesKeyword('RIGHT') ||
            this.matchesKeyword('FULL') ||
            this.matchesKeyword('CROSS');
    },

    // Logic for JOIN statements
    parseJoin() {
        // 1. Handle JOIN type (INNER, LEFT, RIGHT, etc.)
        if (this.matchesKeyword('INNER') ||
            this.matchesKeyword('LEFT') ||
            this.matchesKeyword('RIGHT') ||
            this.matchesKeyword('FULL')) {

            const type = this.currentToken.value;
            this.advance(); // Eat the type (e.g., LEFT)

            // Optional "OUTER" keyword
            if (this.matchesKeyword('OUTER')) {
                this.eatKeyword('OUTER');
            }
        } else if (this.matchesKeyword('CROSS')) {
            this.eatKeyword('CROSS');
        }

        // 2. Expect the word "JOIN"
        this.eatKeyword('JOIN');

        // 3. Parse the table we are joining
        this.parseTable();

        // 4. Parse the "ON" condition (e.g., ON u.id = o.user_id)
        if (this.matchesKeyword('ON')) {
            this.eatKeyword('ON');
            this.parseCondition();
        }
    },

    // Logic for ORDER BY
    parseOrderBy() {
        // Keep parsing while we have columns
        do {
            this.parseExpression(); // The column to order by

            // Optional ASC or DESC
            if (this.matchesKeyword('ASC')) {
                this.eatKeyword('ASC');
            } else if (this.matchesKeyword('DESC')) {
                this.eatKeyword('DESC');
            }

            // If there's a comma, consume it and continue loop
            if (this.currentToken.value === ',') {
                this.eat(TokenType.PUNCTUATION);
            } else {
                break; // No comma? We are done.
            }
        } while (true);
    }
});
