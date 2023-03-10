// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from "vue";
import App from "./App";
import router from "./router";
import "@fortawesome/fontawesome-free/css/all.css";
// import Vuetify from 'vuetify'
import theme from "./theme";
Vue.config.performance = true;

import store from "./store";
import loader from "./loader";
import { setupInterceptors } from "./httpInterceptors";

// import i18n from 'voo-i18n'
// import ElementUI from 'element-ui'
// import locale from 'element-ui/lib/locale/lang/es'
//import moment from "moment";
// progress bar
import VueProgressBar from "vue-progressbar";

import VueI18n from "vue-i18n";

//import VueYouTubeEmbed from 'vue-youtube-embed'
//Vue.use(VueYouTubeEmbed)

import lang from "element-ui/lib/locale/lang/es";
import locale from "element-ui/lib/locale";

locale.use(lang);

//import runtime from "serviceworker-webpack-plugin/lib/runtime";

//import suscribe from "./worker/main";

// if ('serviceWorker' in navigator) {
//   runtime.register();
// }

import Vuetify, {
  VApp,
  VNavigationDrawer,
  VFooter,
  VToolbar,
  VFadeTransition,
  VLayout,
  VFlex,
  VHover,
  VSpacer,
  VIcon,
  VCard,
  VCardText,
  VCardTitle,
  VCardMedia,
  VListTile,
  VListTileContent,
  VListTileTitle,
  VToolbarTitle,
  VForm,
  VContainer,
  VSelect,
  VMenu,
  VTextField,
  VBtn,
  VImg,
  VListTileAction,
  VListTileAvatar,
  VExpandTransition,
  VDialog,
  VList,
  VDatePicker,
  VDivider,
  VSlideYTransition,
  VSlideXTransition,
  VCheckbox,
  VExpansionPanelContent,
  VExpansionPanel,
  VCardActions,
  VToolbarItems,
  VTooltip,
  VTimelineItem,
  VProgressCircular,
  VTimeline,
  VSparkline,
  VBtnToggle,
  VAutocomplete,
  VListTileSubTitle,
  VTextarea,
  VSwitch,
  VAlert,
  VChip,
  VTab,
  VTabs,
  VDataTable,
  VProgressLinear,
  VContent,
  VToolbarSideIcon,
  VTimePicker,
  VRating,
  VRadio,
  VRadioGroup,
  VSnackbar,
  VSubheader,
  VBadge,
  VAvatar,
} from "vuetify/lib";

import { Ripple, Touch } from "vuetify/lib/directives";

import "vuetify/dist/vuetify.min.css"; // Ensure you are using css-loader
import "./stylus/main.styl"; //override vuetify styles

import "../static/theme-primary/index.css";

//import "vue-material-design-icons/styles.css";

// -----------CASL-----------------------
//import ability from "./security/ability";
//import { abilitiesPlugin } from "@casl/vue";

// TODO: the next line is added for debugging purposes and should be removed for production build
// window.ability = ability
// ----------------------------------------

import { APIENDPOINT } from "./app.config";
import axios from "axios";
//CASL
//Vue.use(abilitiesPlugin, ability);

Vue.use(VueI18n);

axios.create({
  baseURL: APIENDPOINT,
});
Vue.prototype.$http = axios;
Vue.prototype.$http.defaults.baseURL = APIENDPOINT;

// Vue.prototype.$ELEMENT = { size: 'small', zIndex: 3000 };

import {
  Button,
  Select,
  Input,
  InputNumber,
  Checkbox,
  CheckboxButton,
  CheckboxGroup,
  Alert,
  Collapse,
  CollapseItem,
  Slider,
  Form,
  FormItem,
  Option,
  OptionGroup,
  MessageBox,
  Notification,
  Radio,
  RadioGroup,
  RadioButton,
  Progress,
  Upload,
  Badge,
} from "element-ui";

Vue.use(Button);
Vue.use(Collapse);
Vue.use(CollapseItem);
Vue.use(Select);
Vue.use(Checkbox);
Vue.use(CheckboxButton);
Vue.use(CheckboxGroup);
Vue.use(Alert);
Vue.use(Input);
Vue.use(InputNumber);
Vue.use(Slider);
Vue.use(Form);
Vue.use(FormItem);
Vue.use(Option);
Vue.use(OptionGroup);
Vue.use(Radio);
Vue.use(RadioGroup);
Vue.use(RadioButton);
Vue.use(Progress);
Vue.use(Upload);
Vue.use(Badge);

Vue.prototype.$alert = MessageBox.alert;
Vue.prototype.$confirm = MessageBox.confirm;
Vue.prototype.$notify = Notification;
// Vue.prototype.$message = Message;

import Inputmask from "inputmask";

Vue.directive("mask", {
  bind: function(el, binding) {
    Inputmask(binding.value).mask(el.getElementsByTagName("INPUT")[0]);
  },
});

// import locale from 'element-ui/lib/locale/lang/es'
// Vue.use(ElementUI, { locale })

Vue.use(VueProgressBar, {
  color: "#007eff",
  failedColor: "red",
  height: "2px",
});

const numberFormats = {
  "en-US": {
    currency: {
      style: "currency",
      currency: "USD",
    },
  },
  "ja-JP": {
    currency: {
      style: "currency",
      currency: "JPY",
      currencyDisplay: "symbol",
    },
  },
};

Vue.config.productionTip = false;
Vue.use(VueI18n);

const i18n = new VueI18n({
  locale: "es", // set locale
  messages: {
    es: require("./locales/es.json"),
    //en: require("./locales/en.json"),
    //fr: require("./locales/fr.json"),
  },
  numberFormats,
});

Vue.use(Vuetify, {
  iconfont: "fa",
  theme: theme,
  components: {
    VApp,
    VNavigationDrawer,
    VFooter,
    VToolbar,
    VFadeTransition,
    VLayout,
    VFlex,
    VHover,
    VSpacer,
    VIcon,
    VCard,
    VCardTitle,
    VCardText,
    VCardMedia,
    VListTile,
    VListTileContent,
    VListTileTitle,
    VToolbarTitle,
    VForm,
    VContainer,
    VSelect,
    VMenu,
    VTextField,
    VBtn,
    VImg,
    VListTileAction,
    VListTileAvatar,
    VExpandTransition,
    VDialog,
    VList,
    VDatePicker,
    VDivider,
    VSlideYTransition,
    VSlideXTransition,
    VCheckbox,
    VExpansionPanelContent,
    VExpansionPanel,
    VCardActions,
    VToolbarItems,
    VTooltip,
    VTimelineItem,
    VProgressCircular,
    VTimeline,
    VSparkline,
    VBtnToggle,
    VAutocomplete,
    VListTileSubTitle,
    VTextarea,
    VSwitch,
    VAlert,
    VChip,
    VTab,
    VTabs,
    VDataTable,
    VProgressLinear,
    VContent,
    VToolbarSideIcon,
    VTimePicker,
    VRating,
    VRadio,
    VRadioGroup,
    VSnackbar,
    VSubheader,
    VBadge,
    VAvatar,
  },
  directives: {
    Ripple,
    Touch,
  },
});

Vue.config.productionTip = false;

router.beforeEach(async function(to, from, next) {
  Vue.prototype.$http.defaults.headers.common["Authorization"] =
    "Bearer " + localStorage.getItem("token");

  let path = to.path;
  // alert(path.split('/search/trip/info/')[0])
  let resolved = router.resolve(path);
  // document.title = to.meta.title(to);
  if (to.name === "home") {
    document.title = "Conectando viajes, creando experiencias";
  }

  if (to.name !== "home") {
    document.title = path.slice(1, path.length);
  }
  // window.scrollTo(0, 0)
  //alert(to.name)

  let isFree =
    path == "/account/login" ||
    path == "/options-access" ||
    ///////////////////////////docs////////////////////////
    path == "/doc/" ||
    path == "/doc/places" ||
    path == "/doc/routes" ||
    path == "/doc/prices" ||
    path == "/doc/templates" ||
    path == "/doc/timetables" ||
    path == "/doc/transport" ||
    path == "/doc/users" ||
    path == "/doc/tickets" ||
    path == "/doc/profile" ||
    path == "/doc/company" ||
    path == "/doc/payout" ||
    path == "/doc/terms" ||
    path == "/doc/ticketshop" ||
    path == "/doc/ticket" ||
    path == "/doc/tablero" ||
    //////////////////////////////////////////////////////
    path == "/" ||
    path == "/we/more" ||
    path == "/we/donate" ||
    path == "/we/donate/thank-you" ||
    path == "/booking/find" ||
    path == "/search" ||
    path == "/search/options" ||
    path == "/search/car/passenger" ||
    path == "/search/car/package" ||
    path.split("/search/trip/info/")[0] == "" ||
    path.split("/user/profile/")[0] == "" ||
    path == "/account/signup" ||
    path == "/we/about" ||
    path == "/infocom" ||
    path == "/features" ||
    path == "/companies" ||
    path == "/we/about-us" ||
    path == "/we/terms" ||
    path == "/we/privacy" ||
    path == "/we/faq" ||
    path == "/timeout" ||
    path == "/account/reset-password" ||
    path == "/account/reset" ||
    path == "/account/invite" ||
    path == "*" ||
    resolved.route.name == "404";

  //if (!store.state.isAuthenticated) {
  //await store.dispatch("tryAutoLogin");
  //}

  if (isFree) {
    // if (localStorage.getItem('token')) {
    //   if (to.meta == 'both') {
    //     next()
    //   } else {
    //     store.dispatch('tryAutoLogin')
    //     if (path = '/') {
    //       next('/' + localStorage.getItem('domain') + '/dashboard')
    //     }
    //   }
    // }
    if (isFree && localStorage.getItem("token")) {
      // store.dispatch('fillData')
      next();
    } else {
      next();
    }
  } else {
    const registrationToken = localStorage.getItem("token");
    const token = localStorage.getItem("token");

    const isRegistrationToken =
      registrationToken !== null &&
      registrationToken !== undefined &&
      registrationToken !== "null" &&
      registrationToken !== "";

    const isToken =
      token !== null && token !== undefined && token !== "null" && token !== "";

    if(store.state.isInitialNavigation === true){
      store.state.isInitialNavigation = false;
    }

    if(store.state.isInitialNavigation === undefined){
      store.state.isInitialNavigation = true;
    }


    //console.log(token, registrationToken);
    //console.log(isToken, isRegistrationToken);

    if (isToken || isRegistrationToken) {
      //store.dispatch('fillData')
      if (store.state.isDriver === null && to.name !== "modalUserApp") {
        next("/account/modal-user");
      } else {
        next();
      }
    } else {
      next("/account/login?modal=email&page=" + path);
    }
  }

  const originalPush = router.push;
  router.push = function push(location) {
    return originalPush.call(this, location).catch((err) => {
      console.warn("router>index.js>push()", err);
    });
  };
});

//HANDLE ROUTE ERRORS HERE

/* eslint-disable no-new */
// new Vue({
//   el: '#app',
//   i18n,
//   router,
//   store,
//   created() {
//     setupInterceptors(loader);
//   },
//   loader,
//   components: { App },
//   template: '<App/>'
// })
//

store
  .dispatch("tryAutoLogin")
  .then(() => {
    new Vue({
      el: "#app",
      render: (h) => h(App),
      created() {
        setupInterceptors(store);
      },
      i18n,
      store,
      router,
      components: { App },
      template: "<App/>",
    }).$mount("#app");
  })
  .catch((err) => {
    new Vue({
      el: "#app",
      render: (h) => h(App),
      created() {
        setupInterceptors(store);
      },
      i18n,
      store,
      router,
      components: { App },
      template: "<App/>",
    }).$mount("#app");
    console.log(err);
  });

// Hot updates
if (module.hot) {
  module.hot.accept(
    ["./locales/es.json", "./locales/en.json", "./locales/fr.json"],
    function() {
      i18n.setLocaleMessage("es", require("./locales/es.json"));
      i18n.setLocaleMessage("en", require("./locales/en.json"));
      i18n.setLocaleMessage("fr", require("./locales/fr.json"));
    }
  );
}
