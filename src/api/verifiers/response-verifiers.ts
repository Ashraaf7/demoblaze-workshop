import { expect } from '@playwright/test';
import type { APIResult } from '../models';
import { step } from '../../utils/step';


export class ResponseVerifiers {
    @step('Verify API Response Is Successful')
    static async verifySuccess(result: APIResult<any>) {
        await expect(result.response).toBeOK(); //2XX ok
    }

    @step('Verify API Response Body')
    static async verifyResponseBody(result: APIResult<any>, expectedBody: any) {
        expect(result.body).toEqual(expectedBody);
    }

    @step((_result: APIResult<any>, errorMessage: string) => `Verify API Error Response "${errorMessage}"`)
    static async verifyError(result: APIResult<any>, errorMessage: string) {
        await ResponseVerifiers.verifyResponseBody(result, { errorMessage: errorMessage })
    }


} 