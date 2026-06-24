//#region Dependencies
import axios, {
    AxiosError,
    AxiosInstance,
    AxiosRequestConfig,
} from 'axios';
//#endregion

//#region Axios Instance
const httpClient: AxiosInstance = axios.create({
    timeout: 15000,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});
//#endregion

//#region Generic Methods
export const HttpClienteConsumoAPI_Get = async <T>(
    baseURL: string,
    url: string,
    config?: AxiosRequestConfig
): Promise<T> => {
    try {
        const response =
            await httpClient.get<T>(
                url,
                {
                    baseURL,
                    ...config,
                }
            );

        return response.data;
    }
    catch (error) {
        const err =
            error as AxiosError;

        throw (
            err.message === 'Network Error'
                ? err.message
                : err.response
        );
    }
};

export const HttpClienteConsumoAPI_Post = async <T, B>(
    baseURL: string,
    url: string,
    body: B,
    config?: AxiosRequestConfig
): Promise<T> => {
    try {
        const response =
            await httpClient.post<T>(
                url,
                body,
                {
                    baseURL,
                    ...config,
                }
            );

        return response.data;
    }
    catch (error) {
        const err =
            error as AxiosError;

        throw (
            err.message === 'Network Error'
                ? err.message
                : err.response
        );
    }
};

export const HttpClienteConsumoAPI_Put = async <T, B>(
    baseURL: string,
    url: string,
    body: B,
    config?: AxiosRequestConfig
): Promise<T> => {
    try {
        const response =
            await httpClient.put<T>(
                url,
                body,
                {
                    baseURL,
                    ...config,
                }
            );

        return response.data;
    }
    catch (error) {
        const err =
            error as AxiosError;

        throw (
            err.message === 'Network Error'
                ? err.message
                : err.response
        );
    }
};

export const HttpClienteConsumoAPI_Delete = async <T>(
    baseURL: string,
    url: string,
    config?: AxiosRequestConfig
): Promise<T> => {
    try {
        const response =
            await httpClient.delete<T>(
                url,
                {
                    baseURL,
                    ...config,
                }
            );
        return response.data;
    }
    catch (error) {
        const err =
            error as AxiosError;

        throw (
            err.message === 'Network Error'
                ? err.message
                : err.response
        );
    }
};
//#endregion