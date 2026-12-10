#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/6ea044b5c86ed8a50e560fea91e10c44fc310d7d14ece2ae8653bbd8c9e6b277/contract';
import startContract from '../../snapshots/6ea044b5c86ed8a50e560fea91e10c44fc310d7d14ece2ae8653bbd8c9e6b277/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/98800818dab21d82b4eb5c1bb9fa2b371d3b2bcfc81903d5d02b47445599a295/contract';
import endContract from '../../snapshots/98800818dab21d82b4eb5c1bb9fa2b371d3b2bcfc81903d5d02b47445599a295/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropTable({ schema: 'public', table: 'Fix' }),
      this.createTable({
        schema: 'public',
        table: 'CellphonePart',
        columns: [
          col('cellphone_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('cellphone_part_purchase', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('problem_name_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Tutorial',
        columns: [
          col('cellphone_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('problem_name_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('tutorial', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.dropNotNull({ schema: 'public', table: 'Problem', column: 'user_comments' }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'CellPhoneOrder',
        column: 'repair_price',
        type: 'numeric(12,2)',
        temporaryDefault: sql`0`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'Model',
        index: 'model_searcb_139e2a64',
        expression: sql`to_tsvector('english', "name")`,
        extras: { type: 'gin' },
      }),
      this.createIndex({
        schema: 'public',
        table: 'ProblemName',
        index: 'problem_name_searcb_139e2a64',
        expression: sql`to_tsvector('english', "name")`,
        extras: { type: 'gin' },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
