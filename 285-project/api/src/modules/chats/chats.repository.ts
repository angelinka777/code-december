import { Database } from "bun:sqlite";
import { UsersController } from "../users/users.controller";
import { createSetAccessorDeclaration } from "typescript/unstable/ast/factory";
import { number } from "zod";
export class ChatsRepository {
    constructor(private readonly database: Database) {}
    public init(): void {
        this.database.run(`
            CREATE TABLE IF NOT EXISTS ChatsRepository(
                id INTEGER PRIMRARY KEY AUTOINCREMENT,
                title TEXT NOT null,
                firstMemberID INTEGER NOT null,
                secondMemberID INTEGER NOT null,
                FOREINGN KEY (firstMemberId) REFERENCES Users(id) ON DELETE CASECADE,
                FOREINGN KEY (secondMemberId) REFERENCES Users(id) ON DELETE CASECADE,
        );
       `);
    this.database.run(`
            CREATE TABLE IF NOT EXISTS ChatsRepository(
                id INTEGER PRIMRARY KEY AUTOINCREMENT,

                content TEXT NOT null,

                chatId INTEGER NOT null,
                authorID INTEGER NOT null,

                FOREINGN KEY (chatId) REFERENCES Users(id) ON DELETE CASECADE,
                FOREINGN KEY (authorId) REFERENCES Users(id) ON DELETE CASECADE,
        );
    `);
}
public findALL(userId: number): ChatType[] {
    return this.database
    .query<ChatWithMembersRowType, [number, number]>(
        `${chatWithMembeersQuery} WHERE chats.firstMemberId = ? OR chats.secondMemberId = ?`
        .all(userId, userId)
    )
}
public findById(id:number): ChatType | null {}
public create(
    title: string,
    firstMemberId: number,
    secondMemberId: number,
): ChatType | null {}

public getMessages(
    chatId: number,
): ChatMessageType[] {

}
public createMessage(
    authorId: number,
    chatId: number,
    content: string
): ChatMessageType {
    
    public update(id:number, title: string): ChatType | null {}
    public destroy(id: number): ChatType | null {}
