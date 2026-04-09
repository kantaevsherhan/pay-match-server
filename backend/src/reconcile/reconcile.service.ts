import { Op } from "sequelize";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";

import Papa from "papaparse";

import { BankTransactionCSV } from "../types/statement";
import { Client } from "../clients/models/client.model";
import { Invoice } from "../invoices/models/invoice.model";
import {
  AuditAction,
  AuditLog as AuditLogModel,
} from "./models/audit-log.model";
import { AuditLog } from "./dto/audit-log.dto";
import { AuditLogInvoice } from "./models/audit-log-invoice.model";

@Injectable()
export class ReconcileService {
  constructor(
    @InjectModel(Client)
    private readonly clientModel: typeof Client,

    @InjectModel(Invoice)
    private readonly invoiceModel: typeof Invoice,

    @InjectModel(AuditLogModel)
    private readonly auditLogModel: typeof AuditLogModel,

    @InjectModel(AuditLogInvoice)
    private readonly auditLogInvoiceModel: typeof AuditLogInvoice,
  ) {}

  async getAll() {
    return await this.auditLogModel.findAll({
      include: [
        {
          model: AuditLogInvoice,
        },
      ],
    });
  }

  async reconcile(statementContent: string) {
    const statementData: Papa.ParseResult<BankTransactionCSV> = Papa.parse(
      statementContent,
      {
        header: true,
        skipEmptyLines: true,
      },
    );

    const result = {
      autoMatched: [] as BankTransactionCSV[],
      questionable: [] as BankTransactionCSV[],
      unmatched: [] as BankTransactionCSV[],
    };

    for (const transaction of statementData.data) {
      const log = await this.auditLogModel.findOne({
        where: {
          tx_id: transaction.tx_id,
        },
      });

      if (log) {
        continue;
      }

      const statementResult = await this.clientModel.findOne({
        where: {
          name: transaction.sender_name,
          iin: transaction.sender_iin,
        },
        include: [
          {
            model: Invoice,
            as: "invoices",
            required: false,
            where: {
              amount: transaction.amount,
              due_date: transaction.date,
              status: {
                [Op.ne]: "PAID",
              },
              [Op.and]: [{ amount: { [Op.gt]: 0 } }],
            },
          },
        ],
      });

      if (statementResult) {
        if (statementResult.invoices && statementResult.invoices.length === 1) {
          transaction.invoices = [];
          transaction.invoices.push(...statementResult.invoices);

          result.autoMatched.push(transaction);
        } else {
          result.questionable.push(transaction);
        }
      } else {
        result.unmatched.push(transaction);
      }
    }

    return result;
  }

  async confirm(logs: AuditLog[]) {
    logs.forEach(async (log) => {
      const auditLog = await this.auditLogModel.create({
        tx_id: log.tx_id,
        action: log.action as AuditAction,
        sender_name: log.sender_name,
        sender_iin: log.sender_iin,
      });

      if (log.invoices && log.invoices.length) {
        log.invoices.forEach(async (i) => {
          const invoice = await this.invoiceModel.findOne({
            where: {
              id: i.invoiceId,
            },
          });

          if (invoice) {
            invoice.amount = invoice.amount - i.amount;
            if (invoice.amount <= 0) {
              invoice.status = "PAID";
            }
            await invoice.save();
          }

          await this.auditLogInvoiceModel.create({
            audit_log_id: auditLog.id,
            invoice_id: i.invoiceId,
            amount: i.amount,
            currency: i.currency,
            due_date: i.due_date,
          });
        });
      }
    });
  }
}
