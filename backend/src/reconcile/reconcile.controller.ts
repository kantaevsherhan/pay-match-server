import {
  Body,
  Controller,
  Get,
  Post,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";

import { ReconcileService } from "./reconcile.service";
import { AuditLog } from "./dto/audit-log.dto";

@Controller()
export class ReconcileController {
  constructor(private readonly reconcileService: ReconcileService) {}

  @Get("all")
  async getAll() {
    return this.reconcileService.getAll();
  }

  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async statement(@UploadedFile() file: Express.Multer.File) {
    const statementContent = file.buffer.toString("utf-8");

    return await this.reconcileService.reconcile(statementContent);
  }

  @Post("confirm")
  async confirm(@Body() logs: AuditLog[]) {
    return await this.reconcileService.confirm(logs);
  }
}
