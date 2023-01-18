<template>
  <v-layout row wrap :class="styleClass">
    <v-flex xs12 v-if="link">
      <router-link to="/we/donate?goto=donate">
        <v-icon :color="ratingDonate.color" small class="pb-1"
          >workspace_premium</v-icon
        >
        <span
          :class="ratingDonate.color + '--text ml-1 font-weight-bold'"
          font-weight-regular
          >{{ ratingDonate.text }}
        </span>
        <span
          :class="ratingDonate.color + '--text ml-1 font-weight-bold'"
          font-weight-regular
          >({{ ratingDonate.ratingDonateRaw }}/100)
        </span>
      </router-link>
    </v-flex>
    <v-flex xs12 v-else>
      <v-tooltip bottom color="primary">
        <template v-slot:activator="{ on }">
          <div v-on="on">
            <v-icon :color="ratingDonate.color" small class="pb-1"
              >workspace_premium</v-icon
            >
            <span
              :class="ratingDonate.color + '--text ml-1 font-weight-bold'"
              font-weight-regular
              >{{ ratingDonate.text }}
            </span>
          </div>
        </template>
        <span>
          {{ ratingDonate.description }}
        </span>
      </v-tooltip>
    </v-flex>
  </v-layout>
</template>

<script>
export default {
  props: ["value", "link", "styleClass"],
  data() {
    return {
      ratingDonate: {},
    };
  },
  watch: {
    ratingDonate(value) {
      this.$emit("input", value);
    },
  },
  created() {
    this.ratingDonate = this.value;
    console.log(this.value)
  },
};
</script>

<style scoped>
a {
  text-decoration: none;
}
</style>
