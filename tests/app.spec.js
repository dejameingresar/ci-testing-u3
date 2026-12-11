const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("carga la aplicación con el estado vacío", async ({ page }) => {
  await expect(page).toHaveTitle(/TaskFlow/);
  await expect(page.getByText("No hay tareas todavía.")).toBeVisible();
  await expect(page.locator("#stat-total")).toHaveText("0");
});

test("agrega una tarea y actualiza los contadores", async ({ page }) => {
  await page.getByPlaceholder("Escribe una tarea").fill("Preparar informe");
  await page.getByRole("button", { name: "Agregar" }).click();
  await expect(page.getByText("Preparar informe")).toBeVisible();
  await expect(page.locator("#stat-total")).toHaveText("1");
  await expect(page.locator("#stat-pending")).toHaveText("1");
});

test("rechaza una tarea vacía", async ({ page }) => {
  await page.getByRole("button", { name: "Agregar" }).click();
  await expect(page.getByText("La tarea no puede estar vacía.")).toBeVisible();
  await expect(page.locator("#stat-total")).toHaveText("0");
});

test("completa una tarea y filtra completadas", async ({ page }) => {
  await page.getByPlaceholder("Escribe una tarea").fill("Configurar pipeline");
  await page.getByRole("button", { name: "Agregar" }).click();
  await page.getByRole("checkbox", { name: "Completar Configurar pipeline" }).check();
  await expect(page.locator("#stat-done")).toHaveText("1");
  await page.getByRole("button", { name: "Completadas", exact: true }).click();
  await expect(page.getByText("Configurar pipeline")).toBeVisible();
  await page.getByRole("button", { name: "Pendientes", exact: true }).click();
  await expect(page.getByText("No hay tareas todavía.")).toBeVisible();
});

test("elimina una tarea", async ({ page }) => {
  await page.getByPlaceholder("Escribe una tarea").fill("Tarea temporal");
  await page.getByRole("button", { name: "Agregar" }).click();
  await page.getByRole("button", { name: "Eliminar Tarea temporal" }).click();
  await expect(page.getByText("Tarea temporal")).toHaveCount(0);
  await expect(page.locator("#stat-total")).toHaveText("0");
});

test("persiste las tareas al recargar", async ({ page }) => {
  await page.getByPlaceholder("Escribe una tarea").fill("Persistir en localStorage");
  await page.getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.getByText("Persistir en localStorage")).toBeVisible();
  await expect(page.locator("#stat-total")).toHaveText("1");
});
