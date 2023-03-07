import Vue from "vue";
import Vuex from "vuex";
import router from "./router";
import { HTTP } from "./app.config";
const uuidv4 = require("uuid/v4");
import { loader } from "./loader";
import { unsubscribeUser, initialise } from "./worker/main.js";

Vue.use(Vuex);

export default new Vuex.Store({
  modules: {
    loader,
  },
  state: {
    showNofifications: false,
    isAuthenticated: false,
    isDriver: false,
    idToken: null,
    userId: null,
    companyId: null,
    user: null,
    domain: null,
    role: null,
    codeView: null,
    locale: null,
    company: null,
    isInitialNavigation: undefined,
  },
  mutations: {
    setInitialNavigation(state, value) {
      state.isInitialNavigation = value;
    },
    setIsDriver(state, isDriver) {
      state.isDriver = isDriver;
    },
    setShowNotifications(state, isNoti) {
      state.showNofifications = isNoti;
    },
    setCompany(state, data) {
      //console.log("habla serio", data)
      state.company = { ...state.company, ...data };
    },
    codeView(state, codeView) {
      state.codeView = codeView;
    },
    authUser(state, userData) {
      state.idToken = userData.token;
      state.userId = userData.userId;
      state.companyId = userData.companyId;
      state.logo = userData.logo;
      state.domain = userData.domain;
      state.role = userData.role;
      state.private = userData.private;
      state.office = userData.office;
      state.accounting = userData.accounting;
      state.isAuthenticated = userData.isAuthenticated;
      state.isDriver = userData.isDriver;
    },
    storeUser(state, user) {
      state.user = user;
    },
    clearAuthData(state) {
      state.idToken = null;
      state.userId = null;
      state.companyId = null;
      state.logo = null;
      state.notifications = null;
      state.userEmail = null;
      state.domain = null;
      state.role = null;
      state.private = null;
      state.office = null;
      state.accounting = null;
      state.codeView = null;
    },
  },

  actions: {
    generateCodeView({ commit, dispatch }) {
      const codeView = uuidv4();
      localStorage.setItem("view", codeView);
      commit("codeView", codeView);
    },
    setLogoutTimer({ commit }, expirationTime) {
      setTimeout(() => {
        // alert("expiro " + expirationTime)
        commit("clearAuthData");
      }, expirationTime * 1000);
    },
    signup({ commit, dispatch }, authData) {
      HTTP.post("user", authData)
        .then((res) => {
          console.log("response signup", res);

          commit("authUser", {
            token: res.data.idToken,
            userId: res.data.localId,
            companyId: res.data.companyId,
            domain: authData.domain,
            role: res.data.role,
            private: res.data.private,
            office: res.data.office,
            isAuthenticated: true,
            isDriver: false,
          });

          const now = new Date();
          const expirationDate = new Date(res.data.expiresIn * 1000);

          localStorage.setItem("token", res.data.idToken);
          localStorage.setItem("role", res.data.role);
          localStorage.setItem("userId", res.data.localId);
          localStorage.setItem("expirationDate", expirationDate);
          localStorage.setItem("companyId", res.data.companyId);
          localStorage.setItem("logo", res.data.logo);
          localStorage.setItem("notifications", res.data.notifications);
          localStorage.setItem("userEmail", res.data.userEmail);
          localStorage.setItem("domain", authData.domain);
          localStorage.setItem("private", authData.private);
          localStorage.setItem("name", res.data.name);
          localStorage.setItem("office", JSON.stringify(authData.office));
          localStorage.setItem(
            "accounting",
            JSON.stringify(authData.accounting)
          );
          // localStorage.setItem('seleccionado_lugar_desde', '')
          // localStorage.setItem('seleccionado_lugar_hasta', '')

          Vue.prototype.$http.defaults.headers.common["Authorization"] =
            "Bearer " + res.data.idToken;

          // dispatch('storeUser', authData)
          // dispatch('setLogoutTimer', res.data.expiresIn)
          // console.log("-------[" + authData.domain);

          dispatch("tryAutoLogin")
            .then(() => {
              router.replace("/" + authData.domain + "/dashboard");
            })
            .catch((err) => {
              console.log(err);
            });
          // router.replace('/' + authData.domain + '/dashboard?phone=true')
        })
        .catch((error) => console.log(error));
    },
    login({ commit, dispatch }, authData) {
      // console.log("try login")
      // alert('')
      return new Promise((resolve, reject) => {
        //HTTP.get('user/auth/' + authData.email + '/' + authData.password)

        const registrationToken = localStorage.getItem("registrationToken")
          ? localStorage.getItem("registrationToken")
          : null;

        HTTP.get(
          "user/auth/" +
            authData.email +
            "/" +
            authData.password +
            "/" +
            registrationToken
        )
          .then((res) => {
            // console.log("si encuentra al usuario")
            // console.log(res)
            const now = new Date();
            const expirationDate = new Date(res.data.expiresIn * 1000);
            localStorage.setItem("token", res.data.idToken);
            localStorage.setItem("userId", res.data.localId);
            localStorage.setItem("role", res.data.role);
            localStorage.setItem("expirationDate", expirationDate);
            localStorage.setItem("companyId", res.data.companyId);
            localStorage.setItem("logo", res.data.logo);
            localStorage.setItem("notifications", res.data.notifications);
            localStorage.setItem("userEmail", res.data.userEmail);
            localStorage.setItem("domain", res.data.domain);
            localStorage.setItem("private", authData.private);
            localStorage.setItem("name", res.data.name);
            localStorage.setItem("office", JSON.stringify(authData.office));
            localStorage.setItem(
              "accounting",
              JSON.stringify(authData.accounting)
            );
            // localStorage.setItem('seleccionado_lugar_desde', '')
            // localStorage.setItem('seleccionado_lugar_hasta', '')
            Vue.prototype.$http.defaults.headers.common["Authorization"] =
              "Bearer " + res.data.idToken;

            //commit("authUser", {
            //token: res.data.idToken,
            //userId: res.data.localId,
            //companyId: res.data.companyId,
            //domain: res.data.domain,
            //private: res.data.private,
            //isAuthenticated: true,
            //isDriver: res.data.isDriver,
            //});

            commit("setShowNotifications", res.data.notifications);

            console.log("login", res.data);

            HTTP.get("admin/company/" + res.data.companyId)
              .then((response) => {
                //console.log("login", resonse.data)
                console.log("get compartan", response.data);
                commit("authUser", {
                  token: res.data.idToken,
                  userId: res.data.localId,
                  companyId: res.data.companyId,
                  domain: res.data.domain,
                  private: res.data.private,
                  isAuthenticated: true,
                  isDriver: response.data.company.is_driver,
                });
                commit("setCompany", response.data.company);
                resolve();
              })
              .catch((e) => {
                console.log(e);
              });

            dispatch("setLogoutTimer", res.data.expiresIn);
            // router.go('/' + res.data.domain + '/dashboard')
            if (authData.page == "none") {
              router.replace("/");
            } else {
              let page = authData.page.replace("null", res.data.domain);
              router.replace(page);
            }
            initialise();
            resolve();
          })
          .catch((error) => {
            console.log(error);
            reject();
          });
      });
    },
    emitError({ commit, dispatch }, error) {
      if (error.response.status == 401) {
        alert("Acción no permitida para este usuario");
      }
    },
    setStatusNotifications({ commit, state }, companyId) {
      let data = {
        receiver: companyId,
        amount: "all",
      };
      HTTP.post("setstatusmessages")
        .then((response) => {
          console.log("data from setStatusNotifications on store", response);
          if (response.data.data) {
            let isNotifications = response.data.data.messages;
            commit("setShowNotifications", isNotifications);
          }
        })
        .catch((error) => console.log(error));
    },

    tryAutoLogin({ commit }) {
      return new Promise((resolve, reject) => {
        const token = localStorage.getItem("token")
          ? localStorage.getItem("token")
          : null;

        const registrationTokenLocalStorage = localStorage.getItem(
          "registrationToken"
        )
          ? localStorage.getItem("registrationToken")
          : null;

        console.log(
          "Try auto login registrationTokenLocalStorage",
          registrationTokenLocalStorage
        );

        const urlParams = new URLSearchParams(window.location.search);

        const registrationTokenFromUrl = urlParams.get("registrationToken");

        const registrationToken = registrationTokenLocalStorage
          ? registrationTokenLocalStorage
          : registrationTokenFromUrl;

        console.log(
          "Try auto login registrationTokenFromUrl",
          registrationTokenFromUrl
        );

        console.log(
          `trying auto login with token: ${token} and registrationToken: ${registrationToken}`
        );

        if (token) {
          Vue.prototype.$http.defaults.headers.common["Authorization"] =
            "Bearer " + token;
        }

        const isRegistrationToken = registrationToken !== "null";

        if (!token && !isRegistrationToken) {
          HTTP.get(`user/logout/${token}/${registrationToken}`)
            .then((response) => {
              console.log("logout for missign token");
            })
            .catch((error) => console.log(error));

          unsubscribeUser(null);

          resolve();

          return;
        }

        const expirationDate = localStorage.getItem("expirationDate");
        const now = new Date();

        //Check if add !registrationToken is safe
        if (now >= expirationDate && !registrationToken) {
          HTTP.get(`user/logout/${token}/${registrationToken}`)
            .then((response) => {
              console.log("logout for expiration token");
            })
            .catch((error) => console.log(error));

          unsubscribeUser(null);

          resolve();

          return;
        }

        const userId = localStorage.getItem("userId");
        const role = localStorage.getItem("role");
        const companyId = localStorage.getItem("companyId");
        const logo = localStorage.getItem("logo");
        const notifications = localStorage.getItem("notifications");
        const userEmail = localStorage.getItem("userEmail");
        const domain = localStorage.getItem("domain");

        HTTP.get(`user/token/${token}/${registrationToken}`)
          .then((response) => {
            let res = response.data.data;
            if (res) {
              Vue.prototype.$http.defaults.headers.common["Authorization"] =
                "Bearer " + res.idToken;

              localStorage.setItem("token", res.idToken);
              localStorage.setItem("role", res.role);
              localStorage.setItem("userId", res.localId);
              localStorage.setItem("expirationDate", expirationDate);
              localStorage.setItem("companyId", res.companyId);
              localStorage.setItem("logo", res.logo);
              localStorage.setItem("notifications", res.notifications);
              localStorage.setItem("userEmail", res.userEmail);
              localStorage.setItem("domain", res.domain);
              localStorage.setItem("name", res.name);
              localStorage.setItem("private", res.private);
              localStorage.setItem("office", JSON.stringify(res.office));
              localStorage.setItem(
                "accounting",
                JSON.stringify(res.accounting)
              );

              //commit("authUser", {
              //token: res.idToken,
              //userId: res.localId,
              //companyId: res.companyId,
              //domain: res.domain,
              //role: res.role,
              //logo: res.logo,
              //private: res.private,
              //isAuthenticated: true,
              //isDriver: res.data.isDriver,
              //});

              if (router.history.current.meta == "public") {
                router.replace("/" + res.domain + "/dashboard");
              }

              HTTP.get("admin/company/" + res.companyId)
                .then((response) => {
                  //console.log("get compartan", response)
                  commit(
                    "setShowNotifications",
                    response.data.company.messages
                  );
                  commit("setCompany", response.data.company);
                  commit("authUser", {
                    token: res.idToken,
                    userId: res.localId,
                    companyId: res.companyId,
                    domain: res.domain,
                    role: res.role,
                    logo: res.logo,
                    private: res.private,
                    isAuthenticated: true,
                    isDriver: response.data.company.is_driver,
                  });
                  resolve();
                })
                .catch((e) => {
                  console.log(e);
                });
            } else {
              commit("clearAuthData");
              localStorage.removeItem("expirationDate");
              localStorage.removeItem("token");
              localStorage.removeItem("role");
              localStorage.removeItem("userId");
              localStorage.removeItem("companyId");
              localStorage.removeItem("logo");
              localStorage.removeItem("notifications");
              localStorage.removeItem("userEmail");
              localStorage.removeItem("domain");
              localStorage.removeItem("name");
              localStorage.removeItem("private");
              localStorage.removeItem("office");
              localStorage.removeItem("accounting");
              localStorage.removeItem("accounting");
              // localStorage.removeItem('seleccionado_lugar_desde', '')
              // localStorage.removeItem('seleccionado_lugar_hasta', '')
              unsubscribeUser(null);

              delete Vue.prototype.$http.defaults.headers.common[
                "Authorization"
              ];

              reject();
            }
          })
          .catch((e) => {
            //console.log(e.message);
            commit("clearAuthData");
            localStorage.removeItem("expirationDate");
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            localStorage.removeItem("userId");
            localStorage.removeItem("companyId");
            localStorage.removeItem("logo");
            localStorage.removeItem("notifications");
            localStorage.removeItem("userEmail");
            localStorage.removeItem("domain");
            localStorage.removeItem("name");
            localStorage.removeItem("private");
            localStorage.removeItem("office");
            localStorage.removeItem("accounting");
            // localStorage.removeItem('seleccionado_lugar_desde', '')
            // localStorage.removeItem('seleccionado_lugar_hasta', '')
            delete Vue.prototype.$http.defaults.headers.common["Authorization"];
            reject();
          });
      }).catch((error) => {
        console.log(error);
        reject();
      });
    },
    fillData({ commit }) {
      //console.log("fillData commit ===========");
      const token = localStorage.getItem("token");

      if (!token) {
        return;
      }

      const expirationDate = localStorage.getItem("expirationDate");
      const now = new Date();

      if (now >= expirationDate) {
        return;
      }

      const userId = localStorage.getItem("userId");
      const role = localStorage.getItem("role");
      const companyId = localStorage.getItem("companyId");
      const logo = localStorage.getItem("logo");
      const notifications = localStorage.getItem("notifications");
      const userEmail = localStorage.getItem("userEmail");
      const domain = localStorage.getItem("domain");
      Vue.prototype.$http.defaults.headers.common["Authorization"] =
        "Bearer " + token;
      // alert("stop")
      // console.log(router.history.current)
      HTTP.get("user/token/" + token)
        .then((response) => {
          let res = response.data.data;
          //console.log(res)
          if (res) {
            localStorage.setItem("token", res.idToken);
            localStorage.setItem("role", res.role);
            localStorage.setItem("userId", res.localId);
            localStorage.setItem("expirationDate", expirationDate);
            localStorage.setItem("companyId", res.companyId);
            localStorage.setItem("logo", res.logo);
            localStorage.setItem("notifications", res.notifications);
            localStorage.setItem("userEmail", res.userEmail);
            localStorage.setItem("domain", res.domain);
            localStorage.setItem("name", res.name);
            localStorage.setItem("private", res.private);
            localStorage.setItem("office", JSON.stringify(res.office));
            localStorage.setItem("accounting", JSON.stringify(res.accounting));
            commit("authUser", {
              token: res.idToken,
              userId: res.localId,
              companyId: res.companyId,
              domain: res.domain,
              private: res.private,
              role: res.role,
              logo: res.logo,
            });
          } else {
            commit("clearAuthData");
            localStorage.removeItem("expirationDate");
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            localStorage.removeItem("userId");
            localStorage.removeItem("companyId");
            localStorage.removeItem("logo");
            localStorage.removeItem("notifications");
            localStorage.removeItem("userEmail");
            localStorage.removeItem("domain");
            localStorage.removeItem("name");
            localStorage.removeItem("private");
            localStorage.removeItem("office");
            localStorage.removeItem("accounting");
            // localStorage.removeItem('seleccionado_lugar_desde', '')
            // localStorage.removeItem('seleccionado_lugar_hasta', '')
            delete Vue.prototype.$http.defaults.headers.common["Authorization"];
          }
        })
        .catch((e) => {
          console.log(e.message);
          commit("clearAuthData");
          localStorage.removeItem("expirationDate");
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          localStorage.removeItem("userId");
          localStorage.removeItem("companyId");
          localStorage.removeItem("logo");
          localStorage.removeItem("notifications");
          localStorage.removeItem("userEmail");
          localStorage.removeItem("domain");
          localStorage.removeItem("name");
          localStorage.removeItem("private");
          localStorage.removeItem("office");
          localStorage.removeItem("accounting");
          // localStorage.removeItem('seleccionado_lugar_desde', '')
          // localStorage.removeItem('seleccionado_lugar_hasta', '')
          delete Vue.prototype.$http.defaults.headers.common["Authorization"];
          // router.replace('/account/login')
        });

      // router.replace('/admin')
    },
    logout({ commit }) {
      //console.log("trying to logout");
      unsubscribeUser(localStorage.getItem("userId"));
      const token = localStorage.getItem("token");
      const registrationToken = localStorage.getItem("registrationToken");

      console.log(
        `taking tokens from localStorage token: ${token} and registrationToken: ${registrationToken}`
      );

      commit("clearAuthData");

      localStorage.removeItem("expirationDate");
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("userId");
      localStorage.removeItem("companyId");
      localStorage.removeItem("logo");
      localStorage.removeItem("notifications");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("domain");
      localStorage.removeItem("name");
      localStorage.removeItem("private");
      localStorage.removeItem("office");
      localStorage.removeItem("accounting");
      // localStorage.removeItem('seleccionado_lugar_desde', '')
      // localStorage.removeItem('seleccionado_lugar_hasta', '')
      delete Vue.prototype.$http.defaults.headers.common["Authorization"];

      HTTP.get(`user/logout/${token}/${registrationToken}`)
        .then((response) => {
          console.log("logout bd", response);
          router.go(`/?registrationToken=${registrationToken}`);
        })
        .catch((error) => console.log(error));
    },
    storeUser({ commit, state }, userData) {
      if (!state.idToken) {
        return;
      }
      HTTP.post("/users.json" + "?auth=" + state.idToken, userData)
        .then((res) => console.log(res))
        .catch((error) => console.log(error));
    },
    fetchUser({ commit, state }) {
      if (!state.idToken) {
        return;
      }
      HTTP.get("/users.json" + "?auth=" + state.idToken)
        .then((res) => {
          //console.log(res)
          const data = res.data;
          const users = [];
          for (let key in data) {
            const user = data[key];
            user.id = key;
            users.push(user);
          }
          //console.log(users);
          commit("storeUser", users[0]);
        })
        .catch((error) => console.log(error));
    },
  },
  getters: {
    codeView: (state) => {
      return state.codeView;
    },
    locale(state) {
      return state.locale;
    },
    user(state) {
      return state.user;
    },
    isAuthenticated(state) {
      return state.idToken !== null;
    },
    domain(state) {
      return state.domain;
    },
  },
});
