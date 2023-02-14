<template>
  <div>
    <MainDriver v-if="$store.state.isDriver" />

    <MainPassenger v-if="!$store.state.isDriver" />
  </div>
</template>
<script>
const MainDriver = () => import("./MainDriver.vue");
const MainPassenger = () => import("./MainPassenger.vue");
import store from "../store";

export default {
  components: {
    MainDriver,
    MainPassenger,
  },
  data() {
    return {};
  },
  beforeRouteEnter(to, from, next) {
    if (store.state.isAuthenticated && store.state.isDriver === null) {
      next("/account/modal-user");
    } else {
      next();
    }
  },
  watch: {},
  methods: {},
  created() {},
};
</script>
<style></style>
