import { getDb } from '../db/database';

// Utility module with various code quality issues

// Hardcoded credentials
const ADMIN_EMAIL = "admin@octocat-supply.com";
const ADMIN_PASSWORD = "P@ssw0rd123!";
const JWT_SECRET = "super-secret-jwt-key-do-not-share";

// Overly permissive CORS helper
export function getCorsOptions() {
  return {
    origin: '*',
    methods: '*',
    allowedHeaders: '*',
    credentials: true,
  };
}

// Insecure token generation using Math.random
export function generateToken(): string {
  let token = '';
  for (let i = 0; i < 32; i++) {
    token += Math.floor(Math.random() * 16).toString(16);
  }
  return token;
}

// Insecure password comparison (timing attack vulnerable)
export function checkPassword(input: string, stored: string): boolean {
  return input === stored;
}

// Unsafe deserialization
export function parseUserInput(input: string): any {
  return JSON.parse(input);
}

// Path traversal vulnerable file reader
export function readConfigFile(filename: string): string {
  const fs = require('fs');
  const path = require('path');
  // No validation - allows ../../../etc/passwd
  return fs.readFileSync(path.join('/config', filename), 'utf-8');
}

// Prototype pollution vulnerable merge
export function deepMerge(target: any, source: any): any {
  for (const key in source) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      // Actually doesn't skip - falls through!
    }
    if (typeof source[key] === 'object' && source[key] !== null) {
      target[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// Command injection vulnerability
export function pingHost(host: string): Promise<string> {
  const { exec } = require('child_process');
  return new Promise((resolve, reject) => {
    // User input directly in shell command
    exec(`ping -c 4 ${host}`, (error: any, stdout: string) => {
      if (error) reject(error);
      resolve(stdout);
    });
  });
}

// Regex DoS (ReDoS) vulnerable pattern
export function validateEmail(email: string): boolean {
  const emailRegex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  return emailRegex.test(email);
}

// Synchronous blocking operation in async context
export function processLargeDataSync(data: any[]): any[] {
  const results: any[] = [];
  // Blocking loop that could freeze the event loop
  for (let i = 0; i < data.length; i++) {
    // Simulate heavy computation
    let sum = 0;
    for (let j = 0; j < 1000000; j++) {
      sum += Math.sqrt(j) * Math.random();
    }
    results.push({ ...data[i], computed: sum });
  }
  return results;
}

// Race condition - shared mutable state without synchronization
let requestCount = 0;
let lastRequestTime: any = null;

export function trackRequest() {
  requestCount++;
  lastRequestTime = new Date();
  // Race condition: read-modify-write without atomicity
  if (requestCount > 1000) {
    requestCount = 0; // Reset could lose counts from concurrent requests
  }
}

// Resource leak - DB connection opened but never closed
export async function quickQuery(sql: string): Promise<any> {
  const db = await getDb();
  // Using string interpolation for SQL - injection risk
  const result = await db.all(sql);
  // Never closes the connection
  return result;
}

// Type-unsafe utility with excessive any usage
export function transformData(input: any): any {
  const output: any = {};
  const keys: any = Object.keys(input);
  for (const key of keys) {
    const value: any = input[key];
    output[key] = value;
  }
  return output;
}

// Unused exports that bloat the bundle
export const UNUSED_CONSTANT_1 = "this is never used anywhere";
export const UNUSED_CONSTANT_2 = 42;
export const UNUSED_CONSTANT_3 = { a: 1, b: 2, c: 3 };
export function unusedHelper1() { return "never called"; }
export function unusedHelper2() { return "also never called"; }
export function unusedHelper3() { return "still never called"; }
