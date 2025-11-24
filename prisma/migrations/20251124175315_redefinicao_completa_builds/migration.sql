/*
  Warnings:

  - You are about to drop the column `createdAt` on the `sistemas` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `sistemas` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `sistemas` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `sistemas` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[nomeBuild]` on the table `sistemas` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `armazenamento` to the `sistemas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `categoria` to the `sistemas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `desempenho` to the `sistemas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nomeBuild` to the `sistemas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `placaVideo` to the `sistemas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `preco` to the `sistemas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `processador` to the `sistemas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ram` to the `sistemas` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "sistemas_email_key";

-- AlterTable
ALTER TABLE "sistemas" DROP COLUMN "createdAt",
DROP COLUMN "email",
DROP COLUMN "name",
DROP COLUMN "updatedAt",
ADD COLUMN     "armazenamento" TEXT NOT NULL,
ADD COLUMN     "categoria" TEXT NOT NULL,
ADD COLUMN     "desempenho" TEXT NOT NULL,
ADD COLUMN     "nomeBuild" TEXT NOT NULL,
ADD COLUMN     "placaVideo" TEXT NOT NULL,
ADD COLUMN     "preco" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "processador" TEXT NOT NULL,
ADD COLUMN     "ram" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "sistemas_nomeBuild_key" ON "sistemas"("nomeBuild");
