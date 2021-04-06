<template>
 <div class="vld-parent">
    <Loading
      :active.sync="show"
      :opacity="0.5"
      :can-cancel="false"
      color="#5dd167"
      :is-full-page="fullPage"
    ></Loading>
  </div>
</template>
<script>
import Loading from "vue-loading-overlay";
// Import stylesheet
import "vue-loading-overlay/dist/vue-loading.css";
export default {
  name: "loader",
  props: ["visible"],
  fullPage: true,
  data() {
    return {
      isLoading: false,
      fullPage: true,
      show: false
    };
  },
  watch: {
    visible(val) {
      if (val) {
        setTimeout(() => {
          this.show = this.visible;
        }, 1000);
      } else {
        this.show = false;
      }
    }
  },
  components: {
    Loading
  }
};
</script>
<style lang="scss"></style>
