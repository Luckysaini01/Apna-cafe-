ALTER TABLE "Order" ADD COLUMN "customerCode" TEXT;

CREATE INDEX "Order_tenantId_customerCode_idx" ON "Order"("tenantId", "customerCode");
