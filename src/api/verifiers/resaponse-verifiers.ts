import { expect } from '@playwright/test';
import type { APIResult } from '../models';


export class ResponseVerifiers {
    static async verifySuccess(result: APIResult<any>) {
        await expect(result.response).toBeOK(); //2XX ok
    }

    static async verifyResponseBody(result: APIResult<any>, expectedBody: any) {
        expect(result.body).toEqual(expectedBody);
    }

    static async verifyError(result: APIResult<any>, errorMessage: string) {
        await ResponseVerifiers.verifyResponseBody(result, { errorMessage: errorMessage })
    }


} 