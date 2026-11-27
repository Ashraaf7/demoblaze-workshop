import { ENDPOINTS } from './endpoits';
import type { APIRequestContext } from '@playwright/test';
import { ApiError, toResult, UserCredentials } from '../models';


export class authApi {
    constructor(private readonly request: APIRequestContext) { }

    private static encodePassword(password: string): string {
        return Buffer.from(password).toString('base64');
    }

    private static payloadCredentials(credentials: UserCredentials) {
        return {
            username: credentials.username,
            password: this.encodePassword(credentials.password)
        };
    }


    //Sign up 
    async signUp(credentials: UserCredentials) {
        return toResult<string | ApiError>(
            await this.request.post(ENDPOINTS.signup, {
                data: authApi.payloadCredentials(credentials)
            })
        );
    }


    //Login 
    async login(credentials: UserCredentials) {
        return toResult<string | ApiError>(
            await this.request.post(ENDPOINTS.login, {
                data: authApi.payloadCredentials(credentials)
            })
        );
    }



    //Extract token 
    static extractToken(responseBody: string): string | null {
        //for example > "Auth_token: dkjfhdafaskhj32"
        return responseBody.slice('Auth_token: '.length)

    }

}