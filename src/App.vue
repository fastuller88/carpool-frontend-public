<template>
  <v-app class="white">
    <Loader :visible="loading" />
    <MainMenu
      :ref="refMenu"
      class="menu mb-5 pb-3"
      :move="move"
      :open="open"
    ></MainMenu>
    <!-- <transition name="fade" @after-leave="$root.$emit('scrollBeforeEnter')"> -->
    <!-- <transition enter-active-class="animated fadeIn" leave-active-class="animated fadeOut" mode="out-in" :duration="200" @after-leave="$root.$emit('scrollBeforeEnter')"> -->
    <transition
      name="fade-down"
      mode="out-in"
      appear
      @after-leave="$root.$emit('scrollBeforeEnter')"
    >
      <router-view> </router-view>
    </transition>
  </v-app>
</template>
<script>
import MainMenu from "./components/Menu";
import { mapState } from "vuex";
import Loader from "./components/Loader";
import { isMobile, isAndroid, isIOS, isChromium } from "mobile-device-detect";
/*const isWebview = require('is-ua-webview');*/

let vh = window.innerHeight * 0.01;
document.documentElement.style.setProperty("--vh", `${vh}px`);

export default {
  components: { MainMenu, Loader },
  name: "app",
  data() {
    return {
      refMenu: 1,
      open: false,
      move: false,
      companyId: "",
    };
  },
  computed: {
    ...mapState("loader", ["loading"]),
  },
  watch: {},

  methods: {
    swipe(direction) {
      this.swipeDirection = direction;
      if (this.swipeDirection === "Left") {
        this.$root.$emit("menuPhoneStatus");
        this.open = true;
      }
      if (this.swipeDirection === "Right") {
        this.$router.push("/nobody/admin/messages/list");
      }
    },
    onScroll(e) {
      var scrollPos = window.scrollY;
      this.move = scrollPos !== 0;
    },
    refresh() {},
    isNativeIOS() {
      console.log(navigator.userAgent)
      return /KombicarIOS\/[0-9\.]+$/.test(navigator.userAgent);
    },

    isNativeAndroid() {
      return /KombicarAndroid\/[0-9\.]+$/.test(navigator.userAgent);
    },
  },
  created() {
    const urlParams = new URLSearchParams(window.location.search);

    const registrationToken = urlParams.get("registrationToken");

    console.log(
      "this is the registrationToken received in url",
      registrationToken
    );

    const isRegistrationToken =
      registrationToken !== null &&
      registrationToken !== undefined &&
      registrationToken !== "null" &&
      registrationToken !== "";

    if (isRegistrationToken) {
      console.log("setting registrationToken", registrationToken);
      localStorage.setItem("registrationToken", registrationToken);
    }

    const currentUrl = window.location.href;

    const device = urlParams.get("device");

    localStorage.setItem("isNativeIOS", this.isNativeIOS());

    localStorage.setItem("device", device);

    console.log(device);

    const isOnlyShowOptions = /options-access/.test(currentUrl);

    const isNativeAndroid = device === "android" || this.isNativeAndroid();

    const isNativeIOS = device === "ios";

    console.log("isOnlyShowOptions", isOnlyShowOptions);

    console.log("isNativeAndroid", isNativeAndroid) 

    console.log("isNativeIOS", isNativeIOS);

    const isWeb = !isNativeAndroid &&  !isNativeIOS; 

    localStorage.setItem("isWeb", isWeb);

    if (!isNativeAndroid && !isNativeIOS && !isOnlyShowOptions) {
      try {
        if (isAndroid && isMobile) {
          console.log("isAndroid && isMobile");

          window.location.href = `intent:#Intent;action=com.kombicar;category=android.intent.category.DEFAULT;category=android.intent.category.BROWSABLE;S.url=${currentUrl};end`;
        }

        if (isIOS && isMobile) {
          console.log("isIOS && isMobile");

          window.location.href = `kombicar://?url=${currentUrl}`;
        }
      } catch (err) {
        console.log(err);
      }
    }

    window.addEventListener("scroll", this.onScroll);

    /*this.$store*/
    /*.dispatch("tryAutoLogin")*/
    /*.then(() => {*/
    /*this.$root.$emit("refreshMenu", "reload");*/
    /*})*/
    /*.catch((err) => {*/
    /*console.log(err);*/
    /*});*/
  },
  destroyed: function() {
    window.removeEventListener("scroll", this.onScroll);
  },
  // configNotifications() {
  //   if ('serviceWorker' in navigator && 'PushManager' in window) {
  //     console.log('Service Worker and Push is supported');
  //     navigator.serviceWorker.register('sw.js')
  //       .then(function(swReg) {
  //         console.log('Service Worker is registered', swReg);
  //         swRegistration = swReg;
  //       })
  //       .catch(function(error) {
  //         console.error('Service Worker Error', error);
  //       });
  //   } else {
  //     console.warn('Push messaging is not supported');
  //     pushButton.textContent = 'Push Not Supported';
  //   }
  // },

  mounted() {
    // this.configNotifications();
  },
};
</script>
<style>
.application {
  font-family: "Poppins", sans-serif !important;
}

.body
  .subehading
  .title
  .headline
  .display-1
  .display-2
  .display-3
  .display-4
  .display-5
  .title {
  font-family: "Poppins", sans-serif !important;
}

.application--wrap {
  min-height: calc(var(--vh, 1vh) * 100) !important;
}

@keyframes fadeInDown {
  from {
    opacity: 0.05;
    transform: translate3d(0, -60px, 0);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes fadeOutUp {
  from {
    opacity: 1;
    transform: none;
  }

  to {
    opacity: 0.05;
    transform: translate3d(0, -60px, 0);
  }
}

.fade-down-enter-active {
  min-height: calc(100% - 65px) !important;
  animation-name: fadeInDown;
  animation-duration: 0.6s;
}

.fade-down-leave-active {
  min-height: calc(100% - 65px) !important;
  animation-name: fadeOutUp;
  animation-duration: 0.4s;
}
/*v-touch="{*/
/*left: () => swipe('Left'),*/
/*right: () => swipe('Right'),*/
/*up: () => swipe('Up'),*/
/*down: () => swipe('Down'),*/
/*}"*/
</style>
