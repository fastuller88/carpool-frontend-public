<template>
  <div>
    <div v-if="$vuetify.breakpoint.mdAndDown">
      <v-text-field @focus="openSelectPhone" @click:append="hanlderAppend" :append-icon="append" v-model="name" :placeholder="placeholder" :prepend-inner-icon="prepend" color="primary" outline single-line hide-details></v-text-field>
    </div>
    <div v-else>
    </div>
    <v-dialog v-model="dialogSelect" v-if="$vuetify.breakpoint.mdAndDown" fullscreen hide-overlay transition="slide-x-reverse-transition">
      <v-card>
        <v-flex xs12 pa-4>
          <places v-model="searchInput" id="phoneFlied" ref="phoneFlied" :placeholder="placeholder" @change="handleChangePlace" :options="{language: 'es', countries: ['ec'], apiKey: 'EXAMPLE_CREDENTIAL_FFD62AC7_NOT_VALID', appId: 'plPDIG46ZYXW'}"></places>
        </v-flex>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import { _ } from 'underscore';
import {
  PLACES_ALGOLIA_TOKEN,
  PLACES_ALGOLIA_API_ID,
} from '../../app.config';
// import algoliasearch from 'algoliasearch/lite';
// import algoliasearch from 'algoliasearch';
import Places from "vue-places";


require('../../../static/css/style.css');
export default {
  props: ['data', 'value', 'prepend', 'placeholder', 'loading', 'append'],
  components: {
    Places
  },
  data() {
    return {
      dialogSelect: false,
      name: '',
      searchInput: ''
    }
  },
  watch: {
    dialogSelect(val) {
      if (!val) return; // you removed `return` here
      requestAnimationFrame(() => {
        return this.$refs.phoneFlied.$el.focus();
      });
    },
    '$route'(to, from) {
      // console.log(to)
      let isOpen = to.query.dialog;
      if (isOpen !== "true")
        this.closeDialog(false);
    },

    value(val) {
      this.name = val.name ? val.name : '';
    },
    'data'(val) {
      // console.log(val)
      // if (val) {
      //   this.dataFlex = _.map(val, place => {
      //     place.objectID = place._id;
      //     return place;
      //   })
      //   console.log("datos cambiados")
      //   const client = algoliasearch('L2BRWB1BF8', '949c4e93a455e68acfaace66414f6983');
      //   const index = client.initIndex('localplaces');
      //   index.saveObjects(this.dataFlex, {
      //     autoGenerateObjectIDIfNotExist: true
      //   }).then(({ objectIDs }) => {
      //     console.log(objectIDs);
      //   });
      // }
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
    handleChangePlace(item) {
      if (item.name) {
        console.log(item)
        this.newValue = item;
        this.name = item.name;
        this.closeDialog();
      }
    },
    closeDialog(back = true) {
      this.dialogSelect = false;
      if (back)
        this.$router.go(-1)
    },
    hanlderAppend() {
      // console.log("inicio cambios")
      this.$emit("appendEvent", false);
    },
    openSelectPhone() {
      console.log(this.value)
      this.$router.push("?dialog=true");
      this.searchInput = this.value ? this.value.name : '';
      this.$refs.phoneFlied.$el.focus();
      // console.log(this.$refs.phoneFlied.$el)
      this.dialogSelect = true;
      this.$refs.phoneFlied.$el.focus();
      // this.$refs.phoneFlied.open;

      // this.$refs.apinput.focus();
    },

  },
  created: function() {
    // console.log("iniciando mi cimpon")


    //console.log(this.selected)
    //console.log(this.val)

  },
  mounted() {


  }
};

</script>
<style>
.ap-input:hover {
  border: 1px solid #fff ! important;
}

.ap-input {
  border: 1px solid #fff ! important;
  border-radius: 16px ! important;
  /*background-color: #f1f2f6 ! important;*/
  background-color: rgb(237, 237, 237) ! important;
  height: 64px ! important;
  color: rgb(5, 71, 82) !important;
  font-weight: 400px !important;
}


.ap-dropdown-menu {
  width: 100%;
  background: #ffffff;
  box-shadow: none !important;
  margin-top: 10px;
  overflow: hidden;
  padding-left: 15px;
  padding-right: 15px;
}

.ap-suggestion {
  color: rgb(5, 71, 82) !important;
  font-weight: 400 !important;
  font-size: 15px !important;
  height: 48px;
  line-height: 48px;
}

.ap-suggestion-icon {
  margin-right: 0px;
  color: rgb(112, 140, 145) !important;
}



.ap-suggestion-icon svg {
  height: 0px;
  width: 0px;
  fill: rgb(112, 140, 145) !important;
}

.ap-address {
  font-size: smaller;
  margin-left: 12px;
  color: rgb(112, 140, 145) !important;
}

.ap-footer {
  opacity: 0;
  height: 0px ! important;
  width: 0px;
}

.ap-suggestion ::after {
  height: 48px;
  line-height: 48px;
  align-items: center;
  align-content: center;
  /*content: "" !important;*/
  color: rgb(112, 140, 145) !important;
  /*margin-right: 20px  !important;*/
  position: absolute;
  right: 0;
  font-size: 32px;

  /*z-index: 2;*/
  padding-right: 30px !important;
  /* content: url("data:image/svg+xml;charset=UTF-8, <svg xmlns='http://www.w3.org/2000/svg' version='1.1' height='100' width='100'><circle cx='50' cy='50' r='40' stroke='black' stroke-width='3' fill='red' /></svg>") !important;*/
  content: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' width='24' height='24' aria-hidden='true'%3E%3Cpolyline fill='none' stroke='%23708C91' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' stroke-miterlimit='10' points='9 18 15 12 9 6'%3E%3C/polyline%3E%3C/svg%3E") !important;

}

</style>
