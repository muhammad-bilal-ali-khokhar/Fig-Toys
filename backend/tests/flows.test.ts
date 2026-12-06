import { afterAll, describe, expect, it, beforeAll } from "vitest";
import request from "supertest";
import { createApp } from "../app";
import { prisma } from "../core/lib/prisma";
import { login } from "./helpers";
import { seedScenario, addStockUnits, auth } from "./seed-flows";

const app = createApp();
let cookie = "";
let vendorId = "";
let customerId = "";
let productId = "";
let bankId = "";
let imeiCounter = 200000000000000;

describe("sale flow: split payment, change, credit, idempotency", () => {
  beforeAll(async () => {
    const s = await seedScenario();
    vendorId = s.vendor.id;
    customerId = s.customer.id;
    productId = s.product.id;
    bankId = s.bank.id;
    cookie = (await login(app, "FLOWS_ADMIN")).cookie;
  });

  async function nextImei() {
    imeiCounter += 1;
    return String(imeiCounter);
  }

  it("rejects a sale when the unit is not in stock (double-sell race guard)", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    // first sale
    const first = await request(app)
      .post("/api/transaction/sale")
      .set(auth(cookie))
      .send({
        contactId: customerId,
        items: [{ productId, unitId: unit.id, quantity: 1, unitPrice: 200000 }],
        payments: [{ method: "CASH", amount: 200000 }],
      });
    expect(first.status).toBe(201);

    // second attempt on the same (now SOLD) unit
    const second = await request(app)
      .post("/api/transaction/sale")
      .set(auth(cookie))
      .send({
        contactId: customerId,
        items: [{ productId, unitId: unit.id, quantity: 1, unitPrice: 200000 }],
        payments: [{ method: "CASH", amount: 200000 }],
      });
    expect(second.status).toBe(400);
    expect(second.body.error?.code).toBe("unit.not_in_stock");
  });

  it("records a CASH sale with tendered/change on the payment", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    const res = await request(app)
      .post("/api/transaction/sale")
      .set(auth(cookie))
      .send({
        contactId: customerId,
        items: [{ productId, unitId: unit.id, quantity: 1, unitPrice: 200000 }],
        payments: [{ method: "CASH", amount: 200000, tendered: 250000 }],
      });
    expect(res.status).toBe(201);
    const txnId = res.body.data.id;
    const payment = await prisma.payment.findFirstOrThrow({ where: { transactionId: txnId } });
    expect(Number(payment.tendered)).toBe(250000);
    expect(Number(payment.change)).toBe(50000);
  });

  it("records a split cash + bank + credit sale and credits the customer balance", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    const res = await request(app)
      .post("/api/transaction/sale")
      .set(auth(cookie))
      .send({
        contactId: customerId,
        items: [{ productId, unitId: unit.id, quantity: 1, unitPrice: 200000 }],
        payments: [
          { method: "CASH", amount: 50000 },
          { method: "BANK_TRANSFER", amount: 100000, bankAccountId: bankId },
          { method: "CREDIT", amount: 50000 },
        ],
      });
    expect(res.status).toBe(201);
    expect(res.body.data.status).toBe("PAID");
    const account = await prisma.creditAccount.findUniqueOrThrow({ where: { contactId: customerId } });
    expect(Number(account.balance)).toBe(50000);

    const paymentCount = await prisma.payment.count({ where: { transactionId: res.body.data.id } });
    expect(paymentCount).toBe(3);
  });

  it("is idempotent: same clientRef returns the existing sale, not a duplicate", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    const clientRef = `sale-${Date.now()}`;
    const body = {
      contactId: customerId,
      clientRef,
      items: [{ productId, unitId: unit.id, quantity: 1, unitPrice: 200000 }],
      payments: [{ method: "CASH", amount: 200000 }],
    };
    const first = await request(app).post("/api/transaction/sale").set(auth(cookie)).send(body);
    const second = await request(app).post("/api/transaction/sale").set(auth(cookie)).send(body);
    expect(first.status).toBe(201);
    expect(second.status).toBe(201);
    expect(first.body.data.id).toBe(second.body.data.id);

    const sold = await prisma.unit.findFirstOrThrow({ where: { id: unit.id } });
    expect(sold.status).toBe("SOLD");
    // stock movement written exactly once for that unit
    const movements = await prisma.stockMovement.count({ where: { unitId: unit.id, type: "OUT" } });
    expect(movements).toBe(1);
  });

  it("purchase is idempotent via clientRef", async () => {
    const clientRef = `pur-${Date.now()}`;
    const imei = await nextImei();
    const body = {
      contactId: vendorId,
      clientRef,
      items: [{ productId, imei, costPrice: 150000, quantity: 1, condition: "NEW" }],
      payments: [{ method: "CASH", amount: 150000 }],
    };
    const first = await request(app).post("/api/transaction/purchase").set(auth(cookie)).send(body);
    const second = await request(app).post("/api/transaction/purchase").set(auth(cookie)).send(body);
    expect(first.status).toBe(201);
    expect(second.status).toBe(201);
    expect(first.body.data.id).toBe(second.body.data.id);
    const unitCount = await prisma.unit.count({ where: { imei } });
    expect(unitCount).toBe(1);
  });
});

describe("returns flow", () => {
  beforeAll(async () => {
    const s = await seedScenario();
    vendorId = s.vendor.id;
    customerId = s.customer.id;
    productId = s.product.id;
    bankId = s.bank.id;
    cookie = (await login(app, "FLOWS_ADMIN")).cookie;
  });

  async function nextImei() {
    imeiCounter += 1;
    return String(imeiCounter);
  }

  it("sale return brings the unit back to stock as USED and reverses credit", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    const sale = await request(app)
      .post("/api/transaction/sale")
      .set(auth(cookie))
      .send({
        contactId: customerId,
        items: [{ productId, unitId: unit.id, quantity: 1, unitPrice: 200000 }],
        payments: [{ method: "CREDIT", amount: 200000 }],
      });
    expect(sale.status).toBe(201);
    const beforeBal = Number((await prisma.creditAccount.findUniqueOrThrow({ where: { contactId: customerId } })).balance);

    const ret = await request(app)
      .post("/api/transaction/sale/returns")
      .set(auth(cookie))
      .send({
        saleId: sale.body.data.id,
        items: [{ productId, unitId: unit.id, quantity: 1 }],
        refundMethod: "CREDIT",
      });
    expect(ret.status).toBe(201);

    const unitAfter = await prisma.unit.findUniqueOrThrow({ where: { id: unit.id } });
    expect(unitAfter.status).toBe("IN_STOCK");
    expect(unitAfter.condition).toBe("USED");
    expect(unitAfter.source).toBe("SALE_RETURN");

    const afterBal = Number((await prisma.creditAccount.findUniqueOrThrow({ where: { contactId: customerId } })).balance);
    expect(afterBal).toBe(beforeBal - 200000);
  });

  it("returns toys by barcode and quantity without an IMEI", async () => {
    const brand = await prisma.brand.create({ data: { name: "ToyBrand" } });
    const category = await prisma.category.create({ data: { name: "Toys", type: "ACCESSORY" } });
    const toy = await prisma.product.create({
      data: {
        brandId: brand.id,
        model: "Toy Race Car",
        categoryId: category.id,
        sku: "TOY-SKU-1",
        barcode: "8907999001",
        sellPrice: 950,
        costPrice: 600,
      },
    });

    const purchase = await request(app)
      .post("/api/transaction/purchase")
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        items: [{ productId: toy.id, quantity: 5, costPrice: 600 }],
        payments: [{ method: "CASH", amount: 3000 }],
      });
    expect(purchase.status).toBe(201);

    const sale = await request(app)
      .post("/api/transaction/sale")
      .set(auth(cookie))
      .send({
        contactId: customerId,
        items: [{ productId: toy.id, quantity: 3, unitPrice: 950 }],
        payments: [{ method: "CASH", amount: 2850 }],
      });
    expect(sale.status).toBe(201);

    const search = await request(app)
      .get("/api/product/search?q=8907999001&statuses=SOLD")
      .set(auth(cookie));
    expect(search.status).toBe(200);
    expect(search.body.data.map((p: { id: string }) => p.id)).toContain(toy.id);

    const info = await request(app)
      .get(`/api/transaction/sale-return-product?productId=${toy.id}`)
      .set(auth(cookie));
    expect(info.status).toBe(200);
    expect(info.body.data.eligible).toBe(true);
    expect(info.body.data.remaining).toBe(3);
    expect(info.body.data.refund).toBe(950);

    const ret = await request(app)
      .post("/api/transaction/sale/returns")
      .set(auth(cookie))
      .send({
        saleId: sale.body.data.id,
        contactId: customerId,
        items: [{ productId: toy.id, quantity: 2, refund: 900 }],
        payments: [{ method: "CASH", amount: 1800 }],
      });
    expect(ret.status).toBe(201);
    expect(Number(ret.body.data.total)).toBe(1800);

    const after = await request(app)
      .get(`/api/transaction/sale-return-product?productId=${toy.id}`)
      .set(auth(cookie));
    expect(after.body.data.remaining).toBe(1);
  });

  it("reports net sold pieces and profit after a return", async () => {
    const brand = await prisma.brand.create({ data: { name: "ReportBrand" } });
    const category = await prisma.category.create({ data: { name: "Report Toys", type: "ACCESSORY" } });
    const toy = await prisma.product.create({
      data: {
        brandId: brand.id,
        model: "Report Racer",
        categoryId: category.id,
        sku: "REP-SKU-1",
        barcode: "8907999002",
        sellPrice: 950,
        costPrice: 600,
      },
    });

    await request(app)
      .post("/api/transaction/purchase")
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        items: [{ productId: toy.id, quantity: 5, costPrice: 600 }],
        payments: [{ method: "CASH", amount: 3000 }],
      });

    const before = await request(app).get("/api/dashboard/overview").set(auth(cookie));
    expect(before.status).toBe(200);

    const sale = await request(app)
      .post("/api/transaction/sale")
      .set(auth(cookie))
      .send({
        contactId: customerId,
        items: [{ productId: toy.id, quantity: 3, unitPrice: 950 }],
        payments: [{ method: "CASH", amount: 2850 }],
      });
    expect(sale.status).toBe(201);

    const ret = await request(app)
      .post("/api/transaction/sale/returns")
      .set(auth(cookie))
      .send({
        saleId: sale.body.data.id,
        contactId: customerId,
        items: [{ productId: toy.id, quantity: 1, refund: 950 }],
        payments: [{ method: "CASH", amount: 950 }],
      });
    expect(ret.status).toBe(201);

    const from = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const to = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

    const report = await request(app)
      .get(`/api/report/sold-returned?from=${from}&to=${to}`)
      .set(auth(cookie));
    expect(report.status).toBe(200);
    const row = report.body.data.rows.find((r: { productId: string }) => r.productId === toy.id);
    expect(row).toMatchObject({
      soldQty: 3,
      returnedQty: 1,
      netQty: 2,
      revenue: 2850,
      refunds: 950,
      cost: 1200,
      profit: 700,
    });

    const profit = await request(app)
      .get(`/api/report/profit?from=${from}&to=${to}`)
      .set(auth(cookie));
    expect(profit.status).toBe(200);
    const model = profit.body.data.byModel.find((m: { name: string }) => m.name === "ReportBrand Report Racer");
    expect(model).toMatchObject({ revenue: 1900, cost: 1200, profit: 700 });

    const after = await request(app).get("/api/dashboard/overview").set(auth(cookie));
    expect(after.body.data.today.profit - before.body.data.today.profit).toBeCloseTo(700, 2);
  });

  it("nets the invoice discount out of reported revenue", async () => {
    const brand = await prisma.brand.create({ data: { name: "DiscountBrand" } });
    const category = await prisma.category.create({ data: { name: "Discount Toys", type: "ACCESSORY" } });
    const toy = await prisma.product.create({
      data: {
        brandId: brand.id,
        model: "Discount Dart",
        categoryId: category.id,
        sku: "DISC-SKU-1",
        barcode: "8907999003",
        sellPrice: 950,
        costPrice: 600,
      },
    });

    await request(app)
      .post("/api/transaction/purchase")
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        items: [{ productId: toy.id, quantity: 3, costPrice: 600 }],
        payments: [{ method: "CASH", amount: 1800 }],
      });

    const sale = await request(app)
      .post("/api/transaction/sale")
      .set(auth(cookie))
      .send({
        contactId: customerId,
        items: [{ productId: toy.id, quantity: 2, unitPrice: 950 }],
        discount: 100,
        payments: [{ method: "CASH", amount: 1800 }],
      });
    expect(sale.status).toBe(201);
    expect(Number(sale.body.data.total)).toBe(1800);

    const from = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const to = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

    const report = await request(app)
      .get(`/api/report/sold-returned?from=${from}&to=${to}`)
      .set(auth(cookie));
    const row = report.body.data.rows.find((r: { productId: string }) => r.productId === toy.id);
    expect(row).toMatchObject({ soldQty: 2, netQty: 2, revenue: 1800, refunds: 0, cost: 1200, profit: 600 });

    const profit = await request(app)
      .get(`/api/report/profit?from=${from}&to=${to}`)
      .set(auth(cookie));
    const model = profit.body.data.byModel.find((m: { name: string }) => m.name === "DiscountBrand Discount Dart");
    expect(model).toMatchObject({ revenue: 1800, cost: 1200, profit: 600 });
  });

  it("voids a sale return and restores the unit to SOLD", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    const sale = await request(app)
      .post("/api/transaction/sale")
      .set(auth(cookie))
      .send({
        contactId: customerId,
        items: [{ productId, unitId: unit.id, quantity: 1, unitPrice: 200000 }],
        payments: [{ method: "CASH", amount: 200000 }],
      });
    const ret = await request(app)
      .post("/api/transaction/sale/returns")
      .set(auth(cookie))
      .send({
        saleId: sale.body.data.id,
        items: [{ productId, unitId: unit.id, quantity: 1 }],
        refundMethod: "CASH",
      });
    expect(ret.status).toBe(201);

    const voidRes = await request(app)
      .post(`/api/transaction/returns/${ret.body.data.id}/void`)
      .set(auth(cookie));
    expect(voidRes.status).toBe(200);

    const unitAfter = await prisma.unit.findUniqueOrThrow({ where: { id: unit.id } });
    expect(unitAfter.status).toBe("SOLD");
  });

  it("purchase return marks the unit RETURNED", async () => {
    const imei = await nextImei();
    const purchase = await request(app)
      .post("/api/transaction/purchase")
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        items: [{ productId, imei, costPrice: 150000, quantity: 1, condition: "NEW" }],
        payments: [{ method: "CASH", amount: 150000 }],
      });
    const unit = await prisma.unit.findUniqueOrThrow({ where: { imei } });

    const ret = await request(app)
      .post("/api/transaction/purchase/returns")
      .set(auth(cookie))
      .send({
        purchaseId: purchase.body.data.id,
        unitIds: [unit.id],
        refundMethod: "CASH",
      });
    expect(ret.status).toBe(201);

    const unitAfter = await prisma.unit.findUniqueOrThrow({ where: { id: unit.id } });
    expect(unitAfter.status).toBe("RETURNED");
  });

  it("returns quantity toys to the supplier without a purchase id", async () => {
    const brand = await prisma.brand.create({ data: { name: "SupplierBrand" } });
    const category = await prisma.category.create({ data: { name: "Supplier Toys", type: "ACCESSORY" } });
    const toy = await prisma.product.create({
      data: {
        brandId: brand.id,
        model: "Supplier Scooter",
        categoryId: category.id,
        sku: "SUP-SKU-1",
        barcode: "8907999004",
        sellPrice: 1500,
        costPrice: 900,
      },
    });

    await request(app)
      .post("/api/transaction/purchase")
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        items: [{ productId: toy.id, quantity: 4, costPrice: 900 }],
        payments: [{ method: "CASH", amount: 3600 }],
      });

    const cashBefore = await prisma.cashAccount.findUnique({ where: { id: "main" } });
    const beforeBalance = Number(cashBefore?.balance ?? 0);

    const ret = await request(app)
      .post("/api/transaction/purchase/returns")
      .set(auth(cookie))
      .send({
        purchaseId: "",
        contactId: vendorId,
        unitIds: [],
        items: [{ productId: toy.id, quantity: 2, refund: 900 }],
        payments: [{ method: "CASH", amount: 1800 }],
      });
    expect(ret.status).toBe(201);
    expect(Number(ret.body.data.total)).toBe(1800);
    expect(ret.body.data.contactId).toBe(vendorId);

    const afterCreate = Number((await prisma.cashAccount.findUniqueOrThrow({ where: { id: "main" } })).balance);
    expect(afterCreate - beforeBalance).toBeCloseTo(1800, 2);
    expect(await prisma.stockMovement.count({ where: { productId: toy.id, type: "OUT", note: "Purchase return" } })).toBe(1);

    const modified = await request(app)
      .put(`/api/transaction/${ret.body.data.id}/purchase-return`)
      .set(auth(cookie))
      .send({
        purchaseId: "",
        unitIds: [],
        items: [{ productId: toy.id, quantity: 1, refund: 900 }],
        payments: [{ method: "CASH", amount: 900 }],
      });
    expect(modified.status).toBe(200);
    expect(Number(modified.body.data.total)).toBe(900);
    const afterModify = Number((await prisma.cashAccount.findUniqueOrThrow({ where: { id: "main" } })).balance);
    expect(afterModify - beforeBalance).toBeCloseTo(900, 2);

    const updated = await prisma.transaction.findUniqueOrThrow({
      where: { id: ret.body.data.id },
      include: { items: true },
    });
    expect(updated.items).toHaveLength(1);
    expect(updated.items[0].quantity).toBe(1);
  });

  it("allows the same accessory barcode across purchases and when modifying", async () => {
    const brand = await prisma.brand.create({ data: { name: "Barcode Brand" } });
    const category = await prisma.category.create({ data: { name: "Barcode Toys", type: "ACCESSORY" } });
    const toy = await prisma.product.create({
      data: {
        brandId: brand.id,
        model: "Barcode Book",
        categoryId: category.id,
        sku: "BC-SKU-1",
        barcode: "2005648070994",
        sellPrice: 1950,
        costPrice: 1050,
      },
    });
    const payload = {
      contactId: vendorId,
      items: [{ productId: toy.id, barcode: "2005648070994", costPrice: 1050, quantity: 1 }],
      payments: [{ method: "CASH", amount: 1050 }],
    };

    const first = await request(app).post("/api/transaction/purchase").set(auth(cookie)).send(payload);
    expect(first.status).toBe(201);
    const second = await request(app).post("/api/transaction/purchase").set(auth(cookie)).send(payload);
    expect(second.status).toBe(201);

    const items = await prisma.transactionItem.findMany({ where: { productId: toy.id } });
    expect(items).toHaveLength(2);
    expect(items.every((i) => i.unitId === null)).toBe(true);
    expect(await prisma.unit.count({ where: { imei: "2005648070994" } })).toBe(0);

    const modified = await request(app)
      .put(`/api/transaction/${second.body.data.id}/purchase`)
      .set(auth(cookie))
      .send(payload);
    expect(modified.status).toBe(200);

    const after = await prisma.transactionItem.findMany({ where: { productId: toy.id, unitId: null } });
    expect(after.reduce((sum, i) => sum + i.quantity, 0)).toBe(2);
  });
});

describe("financial integrity: payments reconcile to transaction totals", () => {
  beforeAll(async () => {
    const s = await seedScenario();
    vendorId = s.vendor.id;
    customerId = s.customer.id;
    productId = s.product.id;
    cookie = (await login(app, "FLOWS_ADMIN")).cookie;
  });

  async function nextImei() {
    imeiCounter += 1;
    return String(imeiCounter);
  }

  it("sum of payments equals total for every recorded transaction", async () => {
    const units = await addStockUnits(productId, 3, 150000, Number(await nextImei()));
    for (let i = 0; i < units.length; i++) {
      await request(app)
        .post("/api/transaction/sale")
        .set(auth(cookie))
        .send({
          contactId: customerId,
          items: [{ productId, unitId: units[i].id, quantity: 1, unitPrice: 200000 }],
          payments: [{ method: "CASH", amount: 200000 }],
        });
    }

    const txns = await prisma.transaction.findMany({ where: { type: "SALE" } });
    for (const t of txns) {
      const sum = await prisma.payment.aggregate({ where: { transactionId: t.id }, _sum: { amount: true } });
      expect(Number(sum._sum.amount ?? 0)).toBeCloseTo(Number(t.total), 2);
    }
  });
});

describe("rebate flow: dealer price protection", () => {
  beforeAll(async () => {
    const s = await seedScenario();
    vendorId = s.vendor.id;
    productId = s.product.id;
    cookie = (await login(app, "FLOWS_ADMIN")).cookie;
  });

  async function nextImei() {
    imeiCounter += 1;
    return String(imeiCounter);
  }

  it("reduces the unit cost and records money in from the dealer", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    const res = await request(app)
      .post("/api/transaction/rebate")
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        items: [{ productId, unitId: unit.id, newCost: 120000 }],
        refundMethod: "CASH",
      });
    expect(res.status).toBe(201);
    expect(Number(res.body.data.total)).toBe(30000);

    const after = await prisma.unit.findUniqueOrThrow({ where: { id: unit.id } });
    expect(Number(after.costPrice)).toBe(120000);
    expect(after.status).toBe("IN_STOCK");

    const payment = await prisma.payment.findFirstOrThrow({ where: { transactionId: res.body.data.id } });
    expect(payment.method).toBe("CASH");
    expect(Number(payment.amount)).toBe(30000);
  });

  it("rejects a rebate when the new price is not lower than cost", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    const res = await request(app)
      .post("/api/transaction/rebate")
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        items: [{ productId, unitId: unit.id, newCost: 150000 }],
        refundMethod: "CASH",
      });
    expect(res.status).toBe(400);
    expect(res.body.error?.code).toBe("rebate.no_drop");
    const after = await prisma.unit.findUniqueOrThrow({ where: { id: unit.id } });
    expect(Number(after.costPrice)).toBe(150000);
  });

  it("voids a rebate and restores the original unit cost", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    const res = await request(app)
      .post("/api/transaction/rebate")
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        items: [{ productId, unitId: unit.id, newCost: 100000 }],
        refundMethod: "CASH",
      });
    expect(res.status).toBe(201);

    const voidRes = await request(app)
      .post(`/api/transaction/rebate/${res.body.data.id}/void`)
      .set(auth(cookie));
    expect(voidRes.status).toBe(200);

    const after = await prisma.unit.findUniqueOrThrow({ where: { id: unit.id } });
    expect(Number(after.costPrice)).toBe(150000);
    expect(await prisma.transaction.findUnique({ where: { id: res.body.data.id } })).toBeNull();
  });

  it("modifies a rebate to a new price", async () => {
    const [unit] = await addStockUnits(productId, 1, 150000, Number(await nextImei()));
    const res = await request(app)
      .post("/api/transaction/rebate")
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        items: [{ productId, unitId: unit.id, newCost: 140000 }],
        refundMethod: "CASH",
      });
    expect(res.status).toBe(201);

    const mod = await request(app)
      .put(`/api/transaction/${res.body.data.id}/rebate`)
      .set(auth(cookie))
      .send({
        contactId: vendorId,
        number: res.body.data.number,
        items: [{ productId, unitId: unit.id, newCost: 110000 }],
        refundMethod: "CASH",
      });
    expect(mod.status).toBe(200);
    expect(Number(mod.body.data.total)).toBe(40000);

    const after = await prisma.unit.findUniqueOrThrow({ where: { id: unit.id } });
    expect(Number(after.costPrice)).toBe(110000);
    const sum = await prisma.payment.aggregate({ where: { transactionId: res.body.data.id }, _sum: { amount: true } });
    expect(Number(sum._sum.amount ?? 0)).toBe(40000);
  });
});

afterAll(async () => {
  await prisma.$disconnect();
});
