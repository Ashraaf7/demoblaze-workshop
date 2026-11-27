import path from 'path';
import dotenv from 'dotenv';
import { existsSync } from 'fs';

const envFile = path.resolve(__dirname, '../../.env.qa');
if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
}

function realURL(name: string) {
    const value = process.env[name]?.trim();
    if (!value) {
        throw new Error(`Environment variable ${name} is not set`);
    }
    return value;
}



export const env = {
    isCI: Boolean(process.env.CI),
    baseURL: realURL('BASE_URL'),
    apiURL: realURL('API_URL')
}