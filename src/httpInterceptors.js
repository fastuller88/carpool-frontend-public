// import httpClient from "./httpClient";
// import axios from 'axios'
const actionScope = `loader`;

import { HTTP } from "./app.config";

export function setupInterceptors({ dispatch }) {
  let requestsPending = 0;
  const req = {
    pending: () => {
      requestsPending++;
      dispatch(`${actionScope}/show`);
    },
    done: () => {
      requestsPending--;
      if (requestsPending <= 0) {
        dispatch(`${actionScope}/hide`);
      }
    }
  };
  HTTP.interceptors.request.use(
    config => {
      req.pending();
      return config;
    },
    error => {
      requestsPending--;
      req.done();
      return Promise.reject(error);
    }
  );
  HTTP.interceptors.response.use(
    response => {
      req.done();
      return Promise.resolve(response);
    },
    error => {
      req.done();
      return Promise.reject(error);
    }
  );
  // HTTP.interceptors.response.use(
  //   config => config,
  //   (error) => {
  //     if (error.response.status === 408 || error.code === 'ECONNABORTED') {
  //       console.log(`A timeout happend on url ${error.config.url}`)
  //     }
  //     return Promise.reject(error);
  //   },
  // );
}
