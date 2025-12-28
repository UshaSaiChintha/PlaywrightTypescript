import { test, expect } from "@playwright/test";
import fs from 'fs';
import {parse} from 'csv-parse/sync';
import * as XLSX from 'xlsx';

const jsonPath = 'testdata/creds.json';
const credentials = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

for (const {email, password, expected} of credentials) {
  test(`Login: ${email}`, async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.click('#loginBtn');
  });
}

// npm install csv-parse
const csvPath = 'testdata/creds.csv';
let fileContent = fs.readFileSync(csvPath, 'utf-8');
const records = parse(fileContent, {columns: true, skip_empty_lines: true}) as { email: string; password: string ; expected: string }[];

for (const data of records) {
  test(`Login: ${data.email}`, async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', data.email);
    await page.fill('#password', data.password);
    await page.click('#loginBtn');
  });
}

// npm install xlsx
// file -> workbook -> sheets -> rows and columns
const xlsxPath = 'testdata/creds.xlsx';
const workbook = XLSX.readFile(xlsxPath);
const sheetName = workbook.SheetNames[0];
const workSheet = workbook.Sheets[sheetName];

const loginData:any = XLSX.utils.sheet_to_json(workSheet);

for (const {email, password, expected} of loginData) {
  test(`Login: ${email}`, async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.click('#loginBtn');
  });
}