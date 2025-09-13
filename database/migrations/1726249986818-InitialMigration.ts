import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1726249986818 implements MigrationInterface {
    name = 'InitialMigration1726249986818'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);
        await queryRunner.query(`CREATE TYPE "public"."users_role_enum" AS ENUM('admin', 'member')`);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "username" character varying(100) NOT NULL, "email" character varying(100) NOT NULL, "password" character varying NOT NULL, "role" "public"."users_role_enum" NOT NULL DEFAULT 'member', "resetPasswordToken" character varying, "resetPasswordExpires" TIMESTAMP, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_fe018e16ebb4b4f63cde6865882" UNIQUE ("username"), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "books" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying(255) NOT NULL, "author" character varying(255) NOT NULL, "genre" character varying(100) NOT NULL, "isbn" character varying(20) NOT NULL, "quantity" integer NOT NULL, "available" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_03b9631706255104867087056a3" UNIQUE ("isbn"), CONSTRAINT "PK_ad180e6183597dd81788220ce60" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."borrowing_records_status_enum" AS ENUM('pending', 'approved', 'rejected', 'returned', 'overdue')`);
        await queryRunner.query(`CREATE TABLE "borrowing_records" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "borrowDate" TIMESTAMP NOT NULL, "dueDate" TIMESTAMP NOT NULL, "returnDate" TIMESTAMP, "status" "public"."borrowing_records_status_enum" NOT NULL DEFAULT 'pending', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "userId" uuid, "bookId" uuid, CONSTRAINT "PK_354247238323a39f5065c7c7f39" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "borrowing_records" ADD CONSTRAINT "FK_8e88699b8f28859733979435f3e" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "borrowing_records" ADD CONSTRAINT "FK_34b3b6f193d3d65013b5266107b" FOREIGN KEY ("bookId") REFERENCES "books"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "borrowing_records" DROP CONSTRAINT "FK_34b3b6f193d3d65013b5266107b"`);
        await queryRunner.query(`ALTER TABLE "borrowing_records" DROP CONSTRAINT "FK_8e88699b8f28859733979435f3e"`);
        await queryRunner.query(`DROP TABLE "borrowing_records"`);
        await queryRunner.query(`DROP TYPE "public"."borrowing_records_status_enum"`);
        await queryRunner.query(`DROP TABLE "books"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
        await queryRunner.query(`DROP EXTENSION "uuid-ossp"`);
    }

}
