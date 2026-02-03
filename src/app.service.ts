import { Injectable } from "@nestjs/common";
import { AppConfig } from "./config/app.config";
import { TypedConfigService } from "./config/type-config.service";
import { DummyService } from "./dummy/dummy.service";
import { LoggerService } from "./logger/logger.service";

@Injectable()
export class AppService {
  constructor(
    private readonly dummyService: DummyService,
    private readonly loggerService: LoggerService,
    private readonly configService: TypedConfigService,
  ) {}

  getHello() {
    const prefix = this.configService.get<AppConfig>("app")?.messagePrefix;
    return this.loggerService.log(
      `${prefix} Hello World! ${this.dummyService.work()}`,
    );
  }
}
