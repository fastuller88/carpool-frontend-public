<template>
  <div>
      <v-card>
        <div class="elevation-0 px-4 pt-4 pb-3">
          <v-text-field browser-autocomplete="nope" v-show="dialogSelect" :autofocus="true" id="phoneFlied" clearable ref="phoneFlied" @click:prepend-inner="closeDialog" v-model="searchInput" block outline single-line hide-details>
            <template v-slot:prepend-inner class="mt-1">
              <v-layout style="margin-top:-9px" row wrap align-center justfi-center>
                <v-btn large flat icon class="ma-0">
                  <v-icon large color="gris" @click="closeDialog">arrow_back_ios</v-icon>
                </v-btn>
              </v-layout>
            </template>
          </v-text-field>
        </div>
        <v-list two-line>
          <template>
            <v-list-tile @click="handlerSelectedItem(item)" v-for="(item, index) in dataFlex" class="px-3" :key="index">
              <v-list-tile-avatar>
                <v-icon height="30" color="textpres3">{{item.type == 'city' ? 'fas fa-map-marker-alt' : item.type == 'Terminal Terrestre' ? 'fas fa-bus' : item.type == 'Aeropuerto' ? 'fas fa-plane' : item.type == 'Estacion' ?' fas fa-train' : item.type == 'Oficina' ? 'fas fa-store-alt' : item.type = 'Parada' ? 'fas fa-street-view' : ''}}</v-icon>
              </v-list-tile-avatar>
              <v-list-tile-content class="textpres--text">
                {{item.name}}
              </v-list-tile-content>
              <v-list-tile-action>
                <v-icon color="textpres3">fas fa-angle-right</v-icon>
              </v-list-tile-action>
            </v-list-tile>
          </template>
        </v-list>
      </v-card>
  </div>
</template>
<script>
import * as _ from 'underscore';
// import algoliasearch from 'algoliasearch/lite';
// import algoliasearch from 'algoliasearch';
// require('../../../static/css/style.css');
export default {
  props: ['data', 'value', 'prepend', 'placeholder', 'loading', 'append'],
  data() {
    return {
      dialogSelect: false,
      dataFlex: '',
      name: '',
      searchInput: '',
    }
  },
  watch: {
    searchInput(val) {
      this.applyFilters(val)
    },
    value(val) {
      this.name = val ? val.name : '';
    },
    'data'(val) {
      if (val) {
        this.dataFlex = _.map(val, place => {
          place.objectID = place._id;
          return place;
        })
      }
    }
  },
  computed: {
    newValue: {
      get() {
        return this.value
      },
      set(newValue) {
        this.name = this.value ? this.value.name : '';
        // console.log("vamos a sert " + newValue)
        this.$emit('input', newValue)

      }
    },
  },
  methods: {
    focusSelectWeb(){
      this.searchInput = '';
    },
    closeDialog(back = true) {
      this.dialogSelect = false;
      if (back)
        this.$router.go(-1)
    },
    hanlderAppend() {
      this.$emit("appendEvent", false);
    },

    handlerSelectedItem(item) {
      this.newValue = item;
      this.name = item.name;
      this.closeDialog();

    },
    applyFilters(val) {
      this.dataFlex = this.data;
      if (val) {
        if (!_.isObject(val)) {
          this.dataFlex = _.map(this.data, d => {
            d.indexOf = d.name.toLowerCase().indexOf(val.toLowerCase());
            return d
          });
          this.dataFlex = _.filter(this.data, d => {
            return d.name.toLowerCase().indexOf(val.toLowerCase()) > -1;
          });
          this.dataFlex = _.sortBy(this.dataFlex, 'indexOf');
        }
      }
    }
  },
  created: function() {
    this.dataFlex = this.data;
          this.searchInput = '';

  },
  mounted() {

  }
};

</script>
<style>
.v-menu__content {
  z-index: 99999 ! important;
}


.v-text-field .v-input__prepend-inner {
  margin-top: 15px ! important;
  padding-right: 9px !important;
}

.v-input__prepend-inner {
  margin-top: 12px ! important;
}

.v-autocomplete__content.v-menu__content {
  border-radius: 16px !important;
}

.v-autocomplete:not(.v-input--is-disabled).v-select.v-text-field input {
  margin-bottom: 10px ! important;
}


.v-autocomplete__content.v-menu__content .v-card {
  border-radius: 16px !important;
}

</style>
