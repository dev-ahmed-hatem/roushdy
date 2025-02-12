import { FieldValues, UseFormSetError, Path } from "react-hook-form";
import React from "react";
import endpoints from "./endpoints";
import axios from "./axiosInstance";
import { AxiosResponse } from "axios";

export interface ErrorResponse {
    detail?: string;
    response?: {
        data?: {
            [key: string]: any;
        };
    };
    [key: string]: any;
}

export const setFormErrors = <T extends FieldValues>(
    errorResponse: ErrorResponse,
    setError: UseFormSetError<T>,
    setFailure: React.Dispatch<React.SetStateAction<string | null>>,
    failureMessage: string
): void => {
    if (errorResponse.response?.data) {
        for (const errorField in errorResponse.response.data) {
            let errorDetail = errorResponse.response.data[errorField],
                message;
            if (errorDetail[0].includes("exist")) {
                message = "قيمة موجودة سابقا";
            } else {
                message = "قيمة غير صالحة";
            }
            setError(errorField as Path<T>, {
                message: message,
            });
        }
    } else {
        setFailure(failureMessage);
    }
};

export const refreshToken = async () => {
    try {
        const response = await axios.post(
            endpoints.token_refresh,
            {},
            { withCredentials: true }
        );
        console.log("refreshed");
        return response.data;
    } catch (error) {
        console.log("Refresh token failed!");
        throw error;
    }
};

export const fetchGradeUnits = async (
    grade: number
): Promise<AxiosResponse> => {
    try {
        const response = await axios.get(
            `${endpoints.grade_units}?class=${grade}`
        );
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const checkRegisteredLesson = async (
    slug: string
): Promise<AxiosResponse> => {
    try {
        const response = await axios.post(endpoints.registered_lesson, {
            slug: slug,
        });
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const registerLesson = async (data: {
    slug: string;
    code: string;
}): Promise<AxiosResponse> => {
    try {
        const response = await axios.post(endpoints.register_lesson, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const getLessonList = async (
    search?: string
): Promise<AxiosResponse> => {
    try {
        const response = axios.get(`${endpoints.lesson_list}?search=${search}`);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const getActivationCodes = async (
    slug?: string,
    page: number = 1
): Promise<AxiosResponse> => {
    try {
        const response = axios.get(
            `${endpoints.code_list}?lesson=${slug}&page=${page}`
        );
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const deleteCode = async (codeID: number): Promise<AxiosResponse> => {
    try {
        const response = axios.delete(`${endpoints.code_list}${codeID}/`);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const generateCodes = async (type: "lesson"|"unit", pk: number, count: number): Promise<AxiosResponse> => {
    try {
        const response = axios.get(`${endpoints.generate_codes}?type=${type}&pk=${pk}&count=${count}`);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
