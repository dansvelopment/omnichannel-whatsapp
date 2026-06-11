import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    stages: [
        { duration: '5s', target: 20 }, // Ramp up to 20 users
        { duration: '15s', target: 20 }, // Stay at 20 users
        { duration: '5s', target: 0 },  // Ramp down
    ],
    thresholds: {
        http_req_duration: ['p(95)<500'], // 95% of requests must complete below 500ms
    },
};

export default function () {
    // 1. Test Nginx routing to Laravel Core
    const resCore = http.get('http://host.docker.internal:8000/');
    check(resCore, {
        'Laravel is healthy (200)': (r) => r.status === 200,
    });

    // 2. Test Nginx routing to Node.js Engine (Will return 502 for now until Issue #11)
    const resNode = http.get('http://host.docker.internal:8000/whatsapp/');
    check(resNode, {
        'Node.js route exists': (r) => r.status === 502 || r.status === 200, 
    });

    sleep(1);
}
