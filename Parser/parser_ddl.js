/**
 * MODULE: DATA DEFINITION (DDL)
 * parser_ddl.js
 * 
 * Handles structure changes:
 * CREATE TABLE..., DROP TABLE..., ALTER TABLE...
 */

Object.assign(Parser.prototype, {

    // --- CREATE ---
    parseCreate() {
        this.eatKeyword('CREATE');

        if (this.matchesKeyword('TABLE')) {
            this.eatKeyword('TABLE');
            this.parseIdentifier(); // Table Name

            this.eat(TokenType.PUNCTUATION); // (
            this.parseColumnDefinitions();
            this.eat(TokenType.PUNCTUATION); // )
        }
        else if (this.matchesKeyword('DATABASE')) {
            this.eatKeyword('DATABASE');
            this.parseIdentifier();
        }
        else {
            throw this.error("Only CREATE TABLE or DATABASE is supported.");
        }
    },

    // --- DROP ---
    parseDrop() {
        this.eatKeyword('DROP');

        if (this.matchesKeyword('TABLE')) {
            this.eatKeyword('TABLE');
        } else if (this.matchesKeyword('DATABASE')) {
            this.eatKeyword('DATABASE');
        }

        this.parseIdentifier(); // Name to drop
    },

    // --- ALTER ---
    parseAlter() {
        this.eatKeyword('ALTER');
        this.eatKeyword('TABLE');
        this.parseIdentifier(); // Table Name

        // Simple support: ADD COLUMN or DROP COLUMN
        if (this.matchesKeyword('ADD')) {
            this.eatKeyword('ADD');
            if (this.matchesKeyword('COLUMN')) this.eatKeyword('COLUMN');

            this.parseColumnDefinition();
        }
        else if (this.matchesKeyword('DROP')) {
            this.eatKeyword('DROP');
            if (this.matchesKeyword('COLUMN')) {
                this.eatKeyword('COLUMN');
            }
            this.parseIdentifier();
        }
    },

    // --- Helpers for Definitions ---

    // Parses: id INT, name VARCHAR
    parseColumnDefinitions() {
        this.parseColumnDefinition();
        while (this.currentToken.value === ',') {
            this.eat(TokenType.PUNCTUATION);
            this.parseColumnDefinition();
        }
    },

    // Parses one column: id INT
    parseColumnDefinition() {
        this.parseIdentifier(); // Column Name
        this.parseDataType();   // Type (INT, VARCHAR)
    },

    parseDataType() {
        // Just consume the type keyword (INT, TEXT, etc)
        // We treat it as an identifier or keyword
        this.advance();

        // Handle optional size: VARCHAR(255)
        if (this.currentToken.value === '(') {
            this.eat(TokenType.PUNCTUATION);
            this.eat(TokenType.LITERAL_NUMBER);
            this.eat(TokenType.PUNCTUATION);
        }
    }
});
