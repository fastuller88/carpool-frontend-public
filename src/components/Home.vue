<template>
  <div>
    <MainDriver v-if="$store.state.isDriver" />

    <MainPassenger v-if="!$store.state.isDriver" />
  </div>
</template>
<script>
const MainDriver = () => import("./MainDriver.vue");
const MainPassenger = () => import("./MainPassenger.vue");

export default {
  components: {
    MainDriver,
    MainPassenger,
  },
  data() {
    return {};
  },
  watch: {},
  methods: {},
  created() {},
};
</script>
<style></style>
