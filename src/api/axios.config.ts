import axios from 'axios';
import { api } from '../../config';

export const axiosInstance = axios.create({
  baseURL: api.url,
});

// export const AxiosInterceptor = ({ children }) => {
//   const [isSet, setIsSet] = useState(false);
//   // const { trigger: postRefresh } = useRequest({
//   //   key: UseCasesAliases.POST_AUTH_REFRESH,
//   // });

//   useEffect(() => {
//     axiosInstance.interceptors.response.use(
//       (response) => response,
//       async (error) => {
//         const session_response_raw = await AsyncStorage.getItem(SESSION_KEY);
//         const session_response = session_response_raw
//           ? JSON.parse(session_response_raw)
//           : null;

//         // get the request that failed
//         const prevRequest = error?.config;
//         const isUnAuthorized =
//           error?.response?.status === 401 && !prevRequest?.sent;

//         console.log('newAccessToken', isUnAuthorized);

//         // if we received an error and the previous request is not in a sent state,
//         // we change the sent state to true to remake the call with new access token
//         // we retrieve the new token if accessToken is expired or missing through a refreshToken
//         if (isUnAuthorized && session_response?.refreshToken) {
//           prevRequest.sent = true;
//           const newAccessToken = await postRefresh({
//             body: {
//               refreshToken: session_response.refreshToken,
//             },
//           });

//           prevRequest.headers[
//             'Authorization'
//           ] = `Bearer ${newAccessToken?.accessToken}`;

//           AsyncStorage.setItem(
//             SESSION_KEY,
//             JSON.stringify({
//               ...session_response,
//               accessToken: newAccessToken?.accessToken,
//               refreshToken: newAccessToken?.refreshToken,
//             }),
//           );

//           return axiosInstance(prevRequest);
//         }

//         return Promise.reject(error);
//       },
//     );

//     axiosInstance.interceptors.request.use(
//       async (config) => {
//         const session_request_raw = await AsyncStorage.getItem(SESSION_KEY);
//         const session_request = session_request_raw
//           ? JSON.parse(session_request_raw)
//           : null;
//         // if header of the request doesn't have Authorization we add it here
//         if (!config.headers['Authorization'] && session_request) {
//           config.headers[
//             'Authorization'
//           ] = `Bearer ${session_request.accessToken}`;
//         }
//         return config;
//       },
//       (error) => Promise.reject(error),
//     );

//     setIsSet(true);
//   }, [postRefresh]);

//   return isSet && children;
// };
