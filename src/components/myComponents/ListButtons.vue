<template>
  <div>
    <v-list >
      <template v-for="(item, index) in items">
        <v-list-tile @click="click(item.link)" :key="index">
          <v-list-tile-action v-if="icon !== 'none'">
            <v-icon
              :class="[
                color !== 'textpres' ? classObjectColor : classObjectDefault,
              ]"
              >{{ icon }}</v-icon
            >
          </v-list-tile-action>
          <v-list-tile-content class="text-xs-left">
            <v-list-tile-title
              :class="[
                color !== 'textpres' ? classObjectColor : classObjectDefault,
              ]"
              >{{ item.text }}</v-list-tile-title
            >
          </v-list-tile-content>
          <v-spacer></v-spacer>
          <v-icon v-if="icon == 'none'" :color="color"
            >fas fa-angle-right</v-icon
          >
        </v-list-tile>
      </template>
    </v-list>
  </div>
</template>
<script>
import * as _ from "underscore";
export default {
  props: {
    items: {
      type: Array,
      default: { text: "texto default", link: "/" },
    },
    color: {
      type: String,
      default: "textpres",
    },
    icon: {
      type: String,
      default: "none",
    },
  },
  data() {
    return {
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      classObjectDefault: "font-weight-bold textpres--text",
      classObjectColor: "font-weight-bold " + this.color + "--text",
    };
  },
  watch: {},
  computed: {},
  methods: {
    click(link) {
      let isPublic = link.includes("/search/trip/info/");
      if (isPublic) {
        this.$router.push(link);
      } else {
        this.$router.push(this.COMPANY_DOMAIN + link);
      }
    },
  },
  created: function() {},
  mounted() {
    // console.log(this.color)
  },
};
</script>
<style scoped>
.my-v-list__tile {
  height: 52px !important;
}
</style>
