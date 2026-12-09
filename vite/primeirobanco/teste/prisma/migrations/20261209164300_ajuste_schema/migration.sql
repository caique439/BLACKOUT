/*
  Warnings:

  - You are about to drop the column `imagemUpload` on the `camisapersonalizada` table. All the data in the column will be lost.
  - You are about to drop the column `preview` on the `camisapersonalizada` table. All the data in the column will be lost.
  - You are about to drop the column `textoPersonalizado` on the `camisapersonalizada` table. All the data in the column will be lost.
  - You are about to drop the column `arquivoImagem` on the `estampa` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email]` on the table `Administrador` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[cpf]` on the table `Cliente` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `email` to the `Administrador` table without a default value. This is not possible if the table is not empty.
  - Added the required column `corCamisa` to the `CamisaPersonalizada` table without a default value. This is not possible if the table is not empty.
  - Added the required column `corTexto` to the `CamisaPersonalizada` table without a default value. This is not possible if the table is not empty.
  - Added the required column `idCliente` to the `CamisaPersonalizada` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cpf` to the `Cliente` table without a default value. This is not possible if the table is not empty.
  - Added the required column `arquivoUrl` to the `Estampa` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `carrinho` DROP FOREIGN KEY `Carrinho_idCliente_fkey`;

-- DropIndex
DROP INDEX `Carrinho_idCliente_fkey` ON `carrinho`;

-- AlterTable
ALTER TABLE `administrador` ADD COLUMN `email` VARCHAR(250) NOT NULL,
    MODIFY `senha` VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE `camisapersonalizada` DROP COLUMN `imagemUpload`,
    DROP COLUMN `preview`,
    DROP COLUMN `textoPersonalizado`,
    ADD COLUMN `corCamisa` VARCHAR(7) NOT NULL,
    ADD COLUMN `corTexto` VARCHAR(7) NOT NULL,
    ADD COLUMN `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `idCliente` INTEGER NOT NULL,
    ADD COLUMN `imagemUploadUrl` VARCHAR(500) NULL,
    ADD COLUMN `nomeCostas` VARCHAR(30) NULL,
    ADD COLUMN `numero` VARCHAR(2) NULL,
    ADD COLUMN `precoUnitario` DECIMAL(10, 2) NULL,
    ADD COLUMN `previewUrl` VARCHAR(500) NULL,
    ADD COLUMN `quantidade` INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN `tamanho` ENUM('PP', 'P', 'M', 'G', 'GG') NOT NULL DEFAULT 'M',
    ADD COLUMN `textoFrente` VARCHAR(50) NULL;

-- AlterTable
ALTER TABLE `cliente` ADD COLUMN `bairro` VARCHAR(100) NULL,
    ADD COLUMN `cidade` VARCHAR(100) NULL,
    ADD COLUMN `cpf` VARCHAR(11) NOT NULL,
    ADD COLUMN `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `endereco` VARCHAR(200) NULL,
    ADD COLUMN `estado` CHAR(2) NULL,
    MODIFY `senha` VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE `designer` MODIFY `senha` VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE `estampa` DROP COLUMN `arquivoImagem`,
    ADD COLUMN `arquivoUrl` VARCHAR(500) NOT NULL,
    ADD COLUMN `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `modelo` ADD COLUMN `ativo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `imagemUrl` VARCHAR(500) NULL;

-- AlterTable
ALTER TABLE `pedido` ADD COLUMN `status` ENUM('PENDENTE', 'PAGO', 'EM_PRODUCAO', 'ENTREGUE', 'CANCELADO') NOT NULL DEFAULT 'PENDENTE',
    ADD COLUMN `total` DECIMAL(10, 2) NOT NULL DEFAULT 0;

-- CreateIndex
CREATE UNIQUE INDEX `Administrador_email_key` ON `Administrador`(`email`);

-- CreateIndex
CREATE UNIQUE INDEX `Cliente_cpf_key` ON `Cliente`(`cpf`);

-- AddForeignKey
ALTER TABLE `Carrinho` ADD CONSTRAINT `Carrinho_idCliente_fkey` FOREIGN KEY (`idCliente`) REFERENCES `Cliente`(`idCliente`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CamisaPersonalizada` ADD CONSTRAINT `CamisaPersonalizada_idCliente_fkey` FOREIGN KEY (`idCliente`) REFERENCES `Cliente`(`idCliente`) ON DELETE CASCADE ON UPDATE CASCADE;
