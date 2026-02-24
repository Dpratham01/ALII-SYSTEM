// backend/database/db.ts
import sqlite3 from "sqlite3";
import { open } from "sqlite";

export class Database {
    private db: any;

    constructor() {
        this.init();
    }

    async init() {
        this.db = await open({
            filename: "./data/alii_system.db",
            driver: sqlite3.Database,
        });
        await this.db.exec(`
            CREATE TABLE IF NOT EXISTS sessions (id INTEGER PRIMARY KEY, data TEXT, createdAt DATETIME DEFAULT CURRENT_TIMESTAMP);
            CREATE TABLE IF NOT EXISTS voiceData (sessionId TEXT, filePath TEXT, createdAt DATETIME DEFAULT CURRENT_TIMESTAMP);
        `);
    }

    insert(table: string, data: any) {
        const columns = Object.keys(data).join(",");
        const placeholders = Object.keys(data).map(() => "?").join(",");
        const values = Object.values(data);
        return this.db.run(`INSERT INTO ${table} (${columns}) VALUES (${placeholders})`, values);
    }

    getAll(table: string) {
        return this.db.all(`SELECT * FROM ${table}`);
    }

    delete(table: string, where: any) {
        const condition = Object.keys(where).map(key => `${key} = ?`).join(" AND ");
        const values = Object.values(where);
        return this.db.run(`DELETE FROM ${table} WHERE ${condition}`, values);
    }
}
