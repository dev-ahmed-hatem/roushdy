const api_base_url = import.meta.env.VITE_API_BASE_URL;

const endpoints = {
    // authentication
    token_obtain: `${api_base_url}auth/login/`,
    token_refresh: `${api_base_url}auth/refresh/`,
    token_verify: `${api_base_url}auth/verify/`,
    logout: `${api_base_url}auth/logout/`,
    authenticated_user: `${api_base_url}auth/authenticated-user/`,

    // users
    users: `${api_base_url}api/users/users/`,
    change_password: `${api_base_url}api/users/change-password/`,

    //lessons
    lesson_list: `${api_base_url}api/lessons/lesson-list/`,
    grade_units: `${api_base_url}api/lessons/grade-units/`,
    registered_lesson: `${api_base_url}api/lessons/registered-lesson/`,
    register_lesson: `${api_base_url}api/lessons/register-lesson/`,
    code_list: `${api_base_url}api/lessons/activation-code/`,
    generate_codes: `${api_base_url}api/lessons/generate-codes/`,
};

export default endpoints;
