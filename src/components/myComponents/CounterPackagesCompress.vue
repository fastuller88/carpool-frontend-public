<template>
  <div>
    <div class="text-xs-center"></div>
    <v-dialog
      v-model="dialog"
      :fullscreen="$vuetify.breakpoint.xsOnly"
      width="500"
      hide-overlay
      transition="slide-x-reverse-transition"
    >
      <v-card>
        <v-toolbar
          height="55px"
          class="elevation-0 textpres--text"
          color="white"
        >
          <v-btn flat icon large v-if="$vuetify.breakpoint.xsOnly">
            <v-icon large color="gris" @click="closeDialog"
              >arrow_back_ios</v-icon
            >
          </v-btn>
          <v-flex xs12 text-xs-left>
            <span class="font-weight-black subheading"
              >Número de encomiendas</span
            ><br />
          </v-flex>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-layout row wrap>
          <v-flex xs12>
            <!-- <v-divider></v-divider> -->
          </v-flex>
          <v-flex xs12>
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
                  :disabled="packages.folder >= maxFolder"
                >
                  <v-icon
                    large
                    :color="packages.folder < maxFolder ? 'primary' : 'gris'"
                    >fas fa-plus</v-icon
                  >
                </v-btn>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs12>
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
                <span class="display-4 textpres2--text">{{
                  packages.box
                }}</span>
              </v-flex>
              <v-flex xs4 text-xs-center>
                <v-btn
                  fab
                  outline
                  color="primary"
                  @click.native="add('box')"
                  :disabled="packages.box >= maxBox"
                >
                  <v-icon
                    large
                    :color="packages.box < maxBox ? 'primary' : 'gris'"
                    >fas fa-plus</v-icon
                  >
                </v-btn>
              </v-flex>
              <v-flex xs12 text-xs-center mt-3>
                <v-btn dark large color="btn-pri" @click="gotoInfoTrip()"
                  >Continuar</v-btn
                >
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
export default {
  props: ["value", "tour", "auto", "available"],
  data() {
    return {
      keyTextTotalPassengers: 99,
      packages: { box: 0, folder: 0 },
      maxBox: 5,
      maxFolder: 5,
      totalPackages: "0 Sobres, 0 Paquetes",
      description: "",
      dialog: false,
      min: 0,
      minBox: 0,
      minFolder: 0,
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
    },
    $route(to, from) {
      let isOpen = to.query.dialog;
      if (isOpen !== "true") this.closeDialog(false);
    },
  },
  computed: {},
  methods: {
    gotoInfoTrip() {
      let path = `/search/trip/info/${this.tour.idTour}/track/${this.tour.id}/${this.packages.box}/${this.packages.folder}`;
      if (this.$vuetify.breakpoint.xsOnly) {
        this.$router.replace(path);
      } else {
        this.$router.push(path);
      }
    },
    closeDialog(back = true) {
      this.dialog = false;
      if (back) this.$router.go(-1);
    },
    openDialog() {
      if (this.$vuetify.breakpoint.xsOnly) {
        this.dialog = true;
        this.$router.push("?dialog=true");
      } else {
        this.$emit("click");
        this.dialog = true;
      }
    },
    add(type) {
      console.log(type, this.packages.box, this.maxBox);

      if (type == "box") {
        if (this.packages.box < this.maxBox) {
          this.packages.box++;
        }
      } else {
        if (this.packages.folder < this.maxBox) {
          this.packages.folder++;
        }
      }

      this.minFolder = this.packages.box > 0 ? 0 : 1;
      this.minBox = this.packages.folder > 0 ? 0 : 1;
    },
    less(type) {
      console.log(type, this.packages.folder, this.maxFolder);
      console.log(this.minBox, this.minFolder);

      this.minFolder = this.packages.box > 0 ? 0 : 1;
      this.minBox = this.packages.folder > 0 ? 0 : 1;

      // console.log(type)
      if (type == "box") {
        if (
          this.packages.folder !== 0 ||
          (this.packages.folder === 0 && this.packages.box > 1)
        ) {
          this.packages.box--;
        }
      } else {
        if (
          this.packages.box !== 0 ||
          (this.packages.box === 0 && this.packages.folder > 1)
        ) {
          this.packages.folder--;
        }
      }
    },
  },
  created() {
    if (this.available) {
      this.maxBox = this.available;
      this.maxFolder = this.available;
    }

    this.packages = this.value;

    console.log(this.packages);

    if (this.auto) {
      this.openDialog();
    }
  },
  mounted() {},
};
</script>
<style scoped></style>
