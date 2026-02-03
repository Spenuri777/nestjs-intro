import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { appConfig } from "./config/app.config";
import { appConfigSchema } from "./config/config.types";
import { typeOrmConfig } from "./config/database.config";
import { TypedConfigService } from "./config/type-config.service";
import { DummyService } from "./dummy/dummy.service";
import { LoggerService } from "./logger/logger.service";
import { MessageFormatterService } from "./message-formatter/message-formatter.service";
import { TasksModule } from "./tasks/tasks.module";
import { Task } from "./tasks/task.entity";
import { User } from "./users/user.entity";
import { TaskLabel } from "./tasks/task-label.entity";
import { authConfig } from "./config/auth.config";
import { UsersModule } from "./users/users.module";

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: TypedConfigService) => ({
        ...configService.get("database"),
        entities: [Task, User, TaskLabel],
      }),
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, typeOrmConfig, authConfig],
      validationSchema: appConfigSchema,
      validationOptions: {
        abortEarly: true,
      },
    }),
    TasksModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    DummyService,
    MessageFormatterService,
    LoggerService,
    { provide: TypedConfigService, useExisting: ConfigService },
  ],
})
export class AppModule {}
