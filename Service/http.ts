import axios from 'axios';

let token: string | null = '';
if (typeof window !== 'undefined') {
  token = localStorage.getItem('token');
}
const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    Authorization: ' Bearer ' + token,
    Accept: 'application/json',
    'content-Type': 'application/json',
  },
});
export default http;
