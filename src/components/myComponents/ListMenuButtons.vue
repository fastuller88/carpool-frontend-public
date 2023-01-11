<template>
  <div>
    <v-list two-line v-if="items.length > 0">
      <template v-for="(item, index) in items" class="py-3">
        <v-list-tile @click="click(item.link)" :key="index">
          <v-list-tile-action>
            <v-badge overlap color="textredintense" v-model="item.notification">
              <template v-slot:badge>
                <v-icon dark small>
                  notifications
                </v-icon>
              </template>
              <v-icon color="textpres3">{{ item.icon }}</v-icon>
            </v-badge>
          </v-list-tile-action>
          <v-list-tile-content class="text-xs-left">
            <v-list-tile-title class="textpres--text">{{
              item.text
            }}</v-list-tile-title>
          </v-list-tile-content>
          <v-spacer></v-spacer>
          <v-icon color="textpres3">fas fa-angle-right</v-icon>
        </v-list-tile>
        <hr class="chr px-3" v-if="item.divider" :key="'hr' + index" />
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
      default: {
        text: "texto default",
        link: "/",
        color: "primary",
        icon: "home",
        divider: false,
        notification: false,
      },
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
      this.$emit("clickButton", link);
      if (link !== "logout") this.$router.push(this.COMPANY_DOMAIN + link);
    },
  },
  created: function() {},
  mounted() {},
};
</script>
<style scoped>
.chr {
  background-color: rgb(237, 237, 237);
  height: 1px;
  border-width: initial;
  border-style: none;
  border-color: initial;
  border-image: initial;
  margin: 0px;
}

.v-list--two-line .v-list__tile {
  height: 60px !important;
}
</style>
