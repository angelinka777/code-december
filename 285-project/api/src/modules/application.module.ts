import { Hono } from "hono";
import { Database } from "bun:sqlite";
import { UsersModule } from "./users/users.module";
import type { ChatsModule } from "./chats/chats.module";

export class ApplicationModule {
  private readonly server: Hono; 
  private readonly database: Database;
  private readonly users: UsersModule;
    private readonly chats: ChatsModule;

  constructor() {
    this.server = new Hono();
    this.database = new Database("platform.sqlite");
    this.database.run("PRAGMA  foregign_keys = ON");

    this.database = new Database("api.sqlite");
    this.users = new UsersModule(this.database);
  }

  public init(): ApplicationModule {
    const { usersRouter, authRouter, validate } = this.users.init();
    this.server.use('*', validate);
    this.server.route('/users', usersRouter);
    this.server.route('/auth', authRouter);

    return this;
  }
  // CHANGED
  public start(): Hono {
    return this.server;
  }
}
