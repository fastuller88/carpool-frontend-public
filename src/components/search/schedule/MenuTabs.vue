<template>
  <div id="menuTabs">
    <v-layout row wrap>
      <v-flex xs12 pt-0>
        <v-tabs grow color="transparent" v-model="activeted">
          <v-tab @click="goto('bus')">
            <v-layout row wrap align-center>
              <v-flex xs2 md5 text-xs-right>
                <v-icon  color="#304dc6">fas fa-bus</v-icon>
              </v-flex>
              <v-flex xs8 md7 text-xs-left pl-2>
                <span class="primary--text text-capitalize font-weight-bold title">Bus</span><br/>
                <span class="text-lowercase textpres3--text subheading">{{data[0].amount}} horarios / </span>
                <span class="text-lowercase textpres3--text subheading">{{data[0].price}} </span>
              </v-flex>
            </v-layout>
          </v-tab>
          <v-tab @click="goto('buseta')">
            <v-layout row wrap align-center>
              <v-flex xs2 md5 text-xs-right>
                <v-icon color="#304dc6">fas fa-bus</v-icon>
              </v-flex>
              <v-flex xs8 md7 text-xs-left pl-2>
                <span class="primary--text text-capitalize font-weight-bold title">Buseta</span><br/>
                <span class="text-lowercase textpres3--text subheading">{{data[1].amount}} horarios / </span>
                <span class="text-lowercase textpres3--text subheading">{{data[1].price}} </span><br/>
              </v-flex>
            </v-layout>
          </v-tab>
        </v-tabs>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
import { HTTP, MBOX_ACC_TOKEN } from "../../../app.config";
import store from "../../../store";
require("../../../../static/css/style.css");
export default {
  name: "menu-tabs-company",
  props: ["active", "data"],
  components: {},
  data() {
    return {
      activeted: this.active
    };
  },
  methods: {
    goto(index) {
      this.$emit("change", index);
    }
  }
};

</script>
<style scoped>
/*.reponav-item {
  border: 1px solid transparent;
  border-radius: 3px 3px 0 0;
  border-top: 3px solid transparent;
  float: left;
  padding: 7px 15px 8px;
  color: #586069;
}*/

.reponav-item.selected {
  background-color: #fff;
  border-color: #e36209 #e1e4e8 transparent;
  color: #24292e;
}

/*.header-routes {
  background-color: #fafbfc ! important;
}*/

.v-tabs__slider {
  /*height: 3px ! important;*/
}

.v-tabs__div {
  border-bottom: 3px solid #e1e4e8 ! important;
}

/*.accent {
	background-color: #304dc6 !important;
	border-color: #304dc6 !important;
}*/

</style>
