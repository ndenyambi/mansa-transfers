/*
  Warnings:

  - A unique constraint covering the columns `[user_id,title]` on the table `products` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "products_title_key";

-- CreateIndex
CREATE UNIQUE INDEX "products_user_id_title_key" ON "products"("user_id", "title");
