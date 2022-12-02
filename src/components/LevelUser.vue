<template>
  <v-layout row wrap :class="styleClass">
    <v-flex xs12 v-if="link">
      <router-link to="/we/donate?goto=donate">
        <v-icon :color="love[ratingDonate].color" small class="pb-1"
          >workspace_premium</v-icon
        >
        <span
          :class="love[ratingDonate].color + '--text ml-1 font-weight-bold'"
          font-weight-regular
          >{{ love[ratingDonate].text }}
        </span>
        <span
          :class="love[ratingDonate].color + '--text ml-1 font-weight-bold'"
          font-weight-regular
          >({{ ratingDonateRaw }}/100)
        </span>
      </router-link>
    </v-flex>
    <v-flex xs12 v-else>
      <v-icon :color="love[ratingDonate].color" small class="pb-1"
        >workspace_premium</v-icon
      >
      <span
        :class="love[ratingDonate].color + '--text ml-1 font-weight-bold'"
        font-weight-regular
        >{{ love[ratingDonate].text }}
      </span>
    </v-flex>
  </v-layout>
</template>

<script>
export default {
  props: ["value", "link", "styleClass"],
  data() {
    return {
      ratingDonateRaw: 0,
      ratingDonate: 0,
      love: [
        { text: "Conocido", color: "textpres3" },
        { text: "Amigo", color: "yellowalg" },
        { text: "Familia", color: "gold" },
        { text: "Guardián", color: "guardian" },
      ],
    };
  },
  watch: {
    ratingDonate(value) {
      this.$emit("input", value);
    },
  },
  created() {
    this.ratingDonate = this.value;

    this.ratingDonate =
      this.ratingDonate !== undefined ? Math.round(this.ratingDonate * 4) : 0;

    this.ratingDonateRaw = this.value * 100;

    this.ratingDonateRaw =
      this.ratingDonateRaw > 100 ? 100 : this.ratingDonateRaw;

    this.ratingDonate =
      this.ratingDonate > 0 ? this.ratingDonate - 1 : this.ratingDonate;

    this.ratingDonate = this.ratingDonate > 3 ? 3 : this.ratingDonate;
  },
};
</script>

<style scoped>
a {
  text-decoration: none;
}
</style>
