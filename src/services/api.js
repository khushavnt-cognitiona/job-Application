import Cookies from 'js-cookie';

const BASE_URL = 'https://apis.ccbp.in';

export const fetchJobs = async ({ queryKey }) => {
    const [_, { employmentType, minPackage, search }] = queryKey;
    const jwtToken = Cookies.get('jwt_token');
    
    // Construct Query Params
    const employmentTypeStr = employmentType.join(',');
    const apiUrl = `${BASE_URL}/jobs?employment_type=${employmentTypeStr}&minimum_package=${minPackage}&search=${search}`;
    
    const options = {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${jwtToken}`,
        },
    };

    const response = await fetch(apiUrl, options);
    if (!response.ok) {
        throw new Error('Failed to fetch jobs');
    }
    const data = await response.json();
    return data;
};

export const fetchJobDetails = async ({ queryKey }) => {
    const [_, id] = queryKey;
    const jwtToken = Cookies.get('jwt_token');
    if (!id) return;

    const apiUrl = `${BASE_URL}/jobs/${id}`;
    const options = {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${jwtToken}`,
        },
    };

    const response = await fetch(apiUrl, options);
    if (!response.ok) {
        throw new Error('Failed to fetch job details');
    }
    const data = await response.json();
    return data;
};
