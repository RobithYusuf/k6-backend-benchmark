import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5000,
  duration: '30s',
};

export default function () {
  const response = http.get('http://localhost:8000/api/v1/health');

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
}
