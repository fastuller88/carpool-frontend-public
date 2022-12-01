<template>
  <div>
    <div class="text-xs-center"></div>
    <div v-if="$vuetify.breakpoint.mdAndDown">
      <v-text-field
        :key="keyTextTotalPassengers"
        @click="openDialog"
        readonly
        v-model="totalPackages"
        prepend-inner-icon="far fa-envelope"
        outline
        single-line
        hide-details
      ></v-text-field>
    </div>
    <div v-else>
      <v-layout
        row
        wrap
        justify-space-between
        align-center
        class="box-packages"
      >
        <v-flex xs2 text-xs-center>
          <v-btn
            small
            fab
            outline
            color="primary"
            @click.native="less('folder')"
            :disabled="packages.folder <= min"
          >
            <v-icon :color="packages.folder > min ? 'primary' : 'gris'"
              >fas fa-minus</v-icon
            >
          </v-btn>
        </v-flex>
        <v-flex xs2 text-xs-center>
          <span class="headline primary--text">{{ packages.folder }}</span>
          <v-icon color="gris4" class="px-2">fas fa-envelope</v-icon>
        </v-flex>
        <v-flex xs2 text-xs-center>
          <v-btn
            small
            fab
            outline
            color="primary"
            @click.native="add('folder')"
            :disabled="packages.folder >= max"
          >
            <v-icon
              color="primary"
              :color="packages.folder < max ? 'primary' : 'gris'"
              >fas fa-plus</v-icon
            >
          </v-btn>
        </v-flex>
        <v-flex xs2 text-xs-center class="vl">
          <v-btn
            small
            fab
            outline
            color="primary"
            @click.native="less('box')"
            :disabled="packages.box <= min"
          >
            <v-icon :color="packages.box > min ? 'primary' : 'gris'"
              >fas fa-minus</v-icon
            >
          </v-btn>
        </v-flex>
        <v-flex xs2 text-xs-center>
          <span class="headline primary--text">{{ packages.box }}</span>
          <v-icon color="gris4" class="px-2">fas fa-box</v-icon>
        </v-flex>
        <v-flex xs2 text-xs-center>
          <v-btn
            small
            fab
            outline
            color="primary"
            @click.native="add('box')"
            :disabled="packages.box >= max"
          >
            <v-icon
              color="primary"
              :color="packages.box < max ? 'primary' : 'gris'"
              >fas fa-plus</v-icon
            >
          </v-btn>
        </v-flex>
      </v-layout>
    </div>
    <v-dialog
      v-model="dialog"
      v-if="$vuetify.breakpoint.mdAndDown"
      fullscreen
      hide-overlay
      transition="slide-x-reverse-transition"
    >
      <v-card>
        <v-toolbar
          height="55px"
          class="elevation-0 textpres--text"
          color="white"
        >
          <v-btn flat icon large>
            <v-icon large color="gris" @click="closeDialog"
              >arrow_back_ios</v-icon
            >
          </v-btn>
          <v-flex xs12 text-xs-center mr-2>
            <span class="font-weight-black subheading"
              >Número de encomiendas</span
            ><br />
          </v-flex>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-layout row wrap>
          <v-flex xs12>
            <v-divider></v-divider>
          </v-flex>
          <v-layout pa-2 row wrap justify-space-between mt-2 align-center>
            <v-flex xs12 text-xs-left>
              <!-- <v-icon large color="bluelight">fas fa-box</v-icon> -->
              <h2 class="textpres2--text px-2 font-weight-black">Sobres</h2>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <v-btn
                fab
                outline
                color="primary"
                @click.native="less('folder')"
                :disabled="packages.folder <= min"
              >
                <v-icon
                  :color="packages.folder > min ? 'primary' : 'gris'"
                  large
                  >fas fa-minus</v-icon
                >
              </v-btn>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <span class="display-4 textpres2--text">{{
                packages.folder
              }}</span>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <v-btn
                fab
                outline
                color="primary"
                @click.native="add('folder')"
                :disabled="packages.folder >= max"
              >
                <v-icon
                  color="primary"
                  large
                  :color="packages.folder < max ? 'primary' : 'gris'"
                  >fas fa-plus</v-icon
                >
              </v-btn>
            </v-flex>
          </v-layout>
          <v-layout pa-2 row wrap justify-space-between mt-2 align-center>
            <v-flex xs12 text-xs-left>
              <!-- <v-icon large color="bluelight">fas fa-box</v-icon> -->
              <h2 class="textpres2--text px-2 font-weight-black">Paquetes</h2>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <v-btn
                fab
                outline
                color="primary"
                @click.native="less('box')"
                :disabled="packages.box <= min"
              >
                <v-icon :color="packages.box > min ? 'primary' : 'gris'" large
                  >fas fa-minus</v-icon
                >
              </v-btn>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <span class="display-4 textpres2--text">{{ packages.box }}</span>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <v-btn
                fab
                outline
                color="primary"
                @click.native="add('box')"
                :disabled="packages.box >= max"
              >
                <v-icon
                  color="primary"
                  large
                  :color="packages.box < max ? 'primary' : 'gris'"
                  >fas fa-plus</v-icon
                >
              </v-btn>
            </v-flex>
            <v-flex xs12 text-xs-center mt-3>
              <v-btn dark large color="btn-pri" @click="closeDialog()"
                >Continuar</v-btn
              >
            </v-flex>
          </v-layout>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import * as _ from "underscore";
export default {
  props: ["value"],
  data() {
    return {
      keyTextTotalPassengers: 99,
      packages: { box: 0, folder: 0 },
      max: 5,
      totalPackages: "0 Sobres, 0 Paquetes",
      description: "",
      dialog: false,
      min: 0,
    };
  },
  watch: {
    "packages.folder"(val) {
      let descriptionFolder =
        this.packages.folder == 1 ? "Sobre, " : "Sobres, ";
      descriptionFolder = this.packages.folder + " " + descriptionFolder;
      let descriptionBox = this.packages.box == 1 ? "Paquete" : "Paquetes";
      descriptionBox = this.packages.box + " " + descriptionBox;
      this.description = descriptionFolder + descriptionBox;
      this.totalPackages = this.description;
      this.keyTextTotalPassengers++;
      // this.$emit('input', val)
    },
    "packages.box"(val) {
      let descriptionFolder =
        this.packages.folder == 1 ? "Sobre, " : "Sobres, ";
      descriptionFolder = this.packages.folder + " " + descriptionFolder;
      let descriptionBox = this.packages.box == 1 ? "Paquete" : "Paquetes";
      descriptionBox = this.packages.box + " " + descriptionBox;
      this.description = descriptionFolder + descriptionBox;
      this.totalPackages = this.description;
      this.keyTextTotalPassengers++;
      // this.$emit('input', val)
    },
    $route(to, from) {
      // console.log(to)
      let isOpen = to.query.dialog;
      if (isOpen !== "true") this.closeDialog(false);
    },
  },
  computed: {},
  methods: {
    closeDialog(back = true) {
      this.dialog = false;
      if (back) this.$router.go(-1);
    },
    openDialog() {
      this.$router.push("?dialog=true");
      this.dialog = true;
    },
    add(type) {
      if (type == "box") {
        if (this.packages.box < this.max) {
          this.packages.box++;
        }
      } else {
        if (this.packages.folder < this.max) {
          this.packages.folder++;
        }
      }
      // console.log(this.packages)
    },
    less(type) {
      // console.log(type)
      if (type == "box") {
        if (this.packages.box > this.min) {
          this.packages.box--;
        }
      } else {
        if (this.packages.folder > this.min) {
          this.packages.folder--;
        }
      }
    },
  },
  created() {
    this.packages = this.value;
  },
  mounted() {},
};
</script>
<style scoped>
.vl {
  /*border-left: 2px solid rgba(0,0,0,0.2);*/
  /*height: 40px;*/
}
</style>
