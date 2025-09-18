import { APIRequestContext, APIResponse } from '@playwright/test';

export async function getUnixTimestampConverter(
    request: APIRequestContext,
    parameter: string | number,
    cached: boolean = true
): Promise<APIResponse> {
    const params: Record<string, string | number> = {
        s: parameter
    };

    if (cached) {
        params['cached'] = '';
    }

    const response = await request.get('api/unix-timestamp-converter/', {
        params: params
    });

    return response;
}
