import { TokenStorageService } from '../app/tokens/token-storage';
const tokenStorage = new TokenStorageService();

export const environment = {
  //api_url: 'http://192.168.43.68:3000/api/',
  api_url: 'http://127.0.0.1:8000/api/',
  //api_url: 'http://localhost:3000/api/',
  // api_url: 'https://topauto1653.thaelan.app/api/',
  //api_url: 'http://192.168.100.229:3000/api/',
  //api_url: 'http://192.168.100.223:3000/api/',
  //api_url: 'http://192.168.43.83:3000/api/',
  token: tokenStorage.getToken(),
  // token:
  //   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3NjdkMjE0OWRjMzM0NjViY2Q3Yjc3OSIsImlhdCI6MTczNjQ4MjYxOCwiZXhwIjoxNzM3MDg3NDE4fQ.r_k5RzIggL0aEoA_tjCL3w4AtsVH6KPpd0ew3pS8TyY',
  //image_url: 'http://192.168.100.15:4200/',
  //image_url: 'http://localhost:4200/',
  //image_url: 'https://topauto1653.thaelan.app/',
  // image_url: 'http://192.168.100.15:4200/',
  //image_url: 'http://localhost:4200/',
};
