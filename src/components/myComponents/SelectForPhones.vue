<template>
  <div>
    <div v-if="$vuetify.breakpoint.mdAndDown">
      <v-text-field
        :browser-autocomplete="''"
        @click="openSelectPhone"
        readonly
        @click:append="hanlderAppend"
        :append-icon="append"
        v-model="name"
        :placeholder="placeholder"
        :prepend-inner-icon="prepend"
        color="primary"
        outline
        single-line
        hide-details
      ></v-text-field>
    </div>
    <div v-else>
      <v-select
        full-width
        @focus="focusSelectWeb"
        :search-input.sync="searchInput"
        @click:append="hanlderAppend"
        return-object
        outline
        single-line
        hide-details
        item-value="name"
        item-text="name"
        :items="dataFlex"
        v-model="newValue"
        :placeholder="placeholder"
        autocomplete
        no-data-text="Sin resultados"
        :prepend-inner-icon="prepend"
        :append-icon="append"
        dense
      >
        <template slot="no-data">
          <v-list-tile>
            <v-list-tile-title>
              Sin resultados
            </v-list-tile-title>
          </v-list-tile>
        </template>
        <template slot="item" slot-scope="{ item }">
          <!-- <v-list two-line> -->
          <v-list-tile-avatar>
            <v-icon height="30" color="textpres3">{{
              item.type == "city"
                ? "fas fa-map-marker-alt"
                : item.type == "Terminal Terrestre"
                ? "fas fa-bus"
                : item.type == "Aeropuerto"
                ? "fas fa-plane"
                : item.type == "Estacion"
                ? " fas fa-train"
                : item.type == "Oficina"
                ? "fas fa-store-alt"
                : (item.type = "Parada" ? "fas fa-street-view" : "")
            }}</v-icon>
          </v-list-tile-avatar>
          <v-list-tile-content class="textpres--text">
            <h3 style="font-weight:500">{{ item.name }}</h3>
          </v-list-tile-content>
          <v-list-tile-action>
            <v-icon color="textpres3">fas fa-angle-right</v-icon>
          </v-list-tile-action>
          <!-- </v-list-tile> -->
          <!-- </v-list> -->
        </template>
      </v-select>
    </div>
    <v-dialog
      v-model="dialogSelect"
      fullscreen
      hide-overlay
      transition="slide-x-reverse-transition"
    >
      <v-card>
        <div class="elevation-0 px-4 pt-4 pb-3">
          <v-text-field
            @keyup.enter="handlerSelectedItem(0)"
            browser-autocomplete="nope"
            v-show="dialogSelect"
            :autofocus="true"
            id="phoneFliedtext"
            clearable
            ref="phoneFliedtext"
            @click:prepend-inner="closeDialog"
            v-model="searchInput"
            block
            outline
            single-line
            hide-details
          >
            <template v-slot:prepend-inner class="mt-1">
              <v-layout
                style="margin-top:-9px"
                row
                wrap
                align-center
                justfi-center
              >
                <v-btn large flat icon class="ma-0">
                  <v-icon large color="gris" @click="closeDialog"
                    >arrow_back_ios</v-icon
                  >
                </v-btn>
              </v-layout>
            </template>
          </v-text-field>
        </div>
        <v-list two-line>
          <template>
            <v-list-tile
              @click="handlerSelectedItem(item)"
              v-for="(item, index) in dataFlex"
              class="px-3"
              :key="index"
            >
              <v-list-tile-avatar>
                <v-icon height="30" color="textpres3">{{
                  item.type == "city"
                    ? "fas fa-map-marker-alt"
                    : item.type == "Terminal Terrestre"
                    ? "fas fa-bus"
                    : item.type == "Aeropuerto"
                    ? "fas fa-plane"
                    : item.type == "Estacion"
                    ? " fas fa-train"
                    : item.type == "Oficina"
                    ? "fas fa-store-alt"
                    : (item.type = "Parada" ? "fas fa-street-view" : "")
                }}</v-icon>
              </v-list-tile-avatar>
              <v-list-tile-content class="textpres--text">
                {{ item.name }}
              </v-list-tile-content>
              <v-list-tile-action>
                <v-icon color="textpres3">fas fa-angle-right</v-icon>
              </v-list-tile-action>
            </v-list-tile>
          </template>
        </v-list>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import * as _ from "underscore";
import Vue from "vue";
// import algoliasearch from 'algoliasearch/lite';
// import algoliasearch from 'algoliasearch';
// require('../../../static/css/style.css');
export default {
  props: ["data", "value", "prepend", "placeholder", "loading", "append"],
  data() {
    return {
      dialogSelect: false,
      dataFlex: "",
      name: "",
      searchInput: "",
    };
  },
  watch: {
    dialogSelect(val) {
      if (!val) return; // you removed `return` here
      requestAnimationFrame(() => {
        return this.$refs.phoneFliedtext.focus();
      });
    },
    $route(to, from) {
      // console.log(to)
      let isOpen = to.query.dialog;
      if (isOpen !== "true") this.closeDialog(false);
    },
    searchInput(val) {
      // console.log('searchInput', val)
      this.applyFilters(val);
    },
    value(val) {
      // console.log("value ", val);
      this.name = val ? val.name : "";
      // this.searchInput = val;
    },
    data(val) {
      // console.log(val)
      if (val) {
        this.dataFlex = _.map(val, (place) => {
          place.objectID = place._id;
          return place;
        });
        // console.log("datos cambiados")
        // const client = algoliasearch('L2BRWB1BF8', '949c4e93a455e68acfaace66414f6983');
        // const index = client.initIndex('localplaces');
        // index.saveObjects(this.dataFlex, {
        //   autoGenerateObjectIDIfNotExist: true
        // }).then(({ objectIDs }) => {
        //   console.log(objectIDs);
        // });
      }
    },
  },
  computed: {
    newValue: {
      get() {
        return this.value;
      },
      set(newValue) {
        this.name = this.value ? this.value.name : "";
        // console.log("vamos a sert " + newValue)
        this.$emit("input", newValue);
      },
    },
  },
  methods: {
    focusSelectWeb() {
      this.searchInput = "";
    },
    closeDialog(back = true) {
      this.dialogSelect = false;
      if (back) this.$router.go(-1);
    },
    hanlderAppend() {
      // console.log("inicio cambios")
      this.$emit("appendEvent", false);
    },

    handlerSelectedItem(item) {
      if (this.dataFlex.length > 0) item = item == 0 ? this.dataFlex[0] : item;
      this.newValue = item;
      this.name = item.name;
      this.closeDialog();
    },
    openSelectPhone() {
      let self = this;
      // console.log(this.value)
      this.$router.push("?dialog=true");
      // this.searchInput = this.value ? this.value.name : '';
      this.searchInput = "";
      this.dialogSelect = true;
      /*if (this.dialogSelect) {*/
        /*Vue.nextTick().then(function() {*/
          /*self.$refs.phoneFliedtext.focus();*/
          /*console.log(self.$refs.phoneFliedtext.focus());*/
        /*});*/
      /*}*/
      // this.$refs.phoneFliedtext.focus();
    },
    applyFilters(val) {
      this.dataFlex = this.data;
      if (val) {
        if (!_.isObject(val)) {
          this.dataFlex = _.map(this.data, (d) => {
            d.indexOf = d.name.toLowerCase().indexOf(val.toLowerCase());
            return d;
          });
          this.dataFlex = _.filter(this.data, (d) => {
            return d.name.toLowerCase().indexOf(val.toLowerCase()) > -1;
          });
          this.dataFlex = _.sortBy(this.dataFlex, "indexOf");
        }
      }
    },
  },
  created: function() {
    // this.dataFlex = this.data;
    this.dataFlex = [];
  },
  mounted() {},
};
</script>
<style>
.v-menu__content {
  z-index: 99999 !important;
}

.v-text-field .v-input__prepend-inner {
  margin-top: 15px !important;
  padding-right: 9px !important;
}

.v-input__prepend-inner {
  margin-top: 12px !important;
}

.v-autocomplete__content.v-menu__content {
  border-radius: 16px !important;
}

.v-autocomplete:not(.v-input--is-disabled).v-select.v-text-field input {
  margin-bottom: 10px !important;
}

.v-autocomplete__content.v-menu__content .v-card {
  border-radius: 16px !important;
}

.v-autocomplete:not(.v-input--is-disabled).v-select.v-text-field input:hover {
    border: 0px solid rgba(0,0,0,0.54);
}

</style>
