<template>
  <div>
    <div id="serachSchedule" class="gris5">
      <div class="container-xl mx-auto mt-3">
        <v-container grid-list-md class="mt-0 pt-0 mb-5 pb-5">
          <v-layout row wrap>
            <v-flex xs12 py-1>
              <v-card max-width="620" flat class="mx-auto">
                <v-layout row wrap>
                  <v-flex xs12>
                    <v-card max-width="520" flat class="mx-auto">
                      <v-layout column>
                        <v-flex xs12 v-if="!$store.state.isAuthenticated">
                          <HeaderHome
                            @handlerHeaderIsLoaded="handlerHeaderIsLoaded"
                          />
                        </v-flex>

                        <transition name="fade">
                          <v-flex v-show="headerIsLoaded">
                            <div>
                              <v-layout justify-center row wrap>
                                <v-flex>
                                  <SearchGeneral
                                    :isFlat="true"
                                    key="searchPhone"
                                  ></SearchGeneral>
                                </v-flex>
                              </v-layout>
                            </div>
                          </v-flex>
                        </transition>
                        <v-flex xs12>
                          <MyNextConfirmTrip />
                        </v-flex>
                        <v-flex xs12 v-if="!$store.state.isAuthenticated">
                          <SubHeaderHome
                            @handlerHeaderIsLoaded="handlerHeaderIsLoaded"
                          />
                        </v-flex>

                        <transition name="fade">
                          <v-flex xs12 v-if="headerIsLoaded">
                            <v-layout row wrap>
                              <v-flex xs12 mb-3>
                                <span
                                  class="title secondary--text font-weight-regular"
                                  >Próximas salidas

                                  <v-btn flat icon large>
                                    <v-icon
                                      medium
                                      color="primary"
                                      @click="refreshNextTours"
                                      >sync</v-icon
                                    >
                                  </v-btn>
                                </span>
                              </v-flex>
                              <v-flex xs12>
                                <NextDepartures
                                  @showCounters="showCounters"
                                ></NextDepartures>
                              </v-flex>
                            </v-layout>
                          </v-flex>
                        </transition>

                        <v-flex
                          xs12
                          mt-5
                          v-if="!$store.state.isAuthenticated && headerIsLoaded"
                        >
                          <v-layout row wrap>
                            <v-flex xs12 mt-5>
                              <v-divider></v-divider>
                            </v-flex>
                            <v-flex xs12>
                              <Footer></Footer>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                      </v-layout>
                    </v-card>
                  </v-flex>
                </v-layout>
              </v-card>
            </v-flex>
          </v-layout>
        </v-container>

        <div
          xs12
          class="sticky-bottom-home u-separator-top-home text-xs-center"
          v-if="
            $vuetify.breakpoint.xsOnly &&
              !isLoadingNextTours &&
              $store.state.isAuthenticated
          "
        >
          <v-btn
            flat
            color="primary"
            @click="$router.push('/none/admin/messages/list')"
          >
            <v-badge
              overlap
              color="textredintense"
              v-model="$store.state.showNofifications"
            >
              <template v-slot:badge>
                <v-icon dark small> notifications </v-icon>
              </template>
              <v-icon>fas fa-comments</v-icon>
            </v-badge>
            <span class="text-lowercase ml-3 primary--text">
              Mensajes
            </span>
          </v-btn>

          <v-btn
            flat
            color="primary"
            @click="$router.push('/none/admin/tours/list-tours')"
          >
            <v-icon left>reorder</v-icon>
            <span class="text-lowercase primary--text">Mis solicitudes</span>
          </v-btn>
        </div>
      </div>
    </div>
    <Counter
      :auto="autoOpenCounterSeats && showDialog"
      :seats="availableSeats"
      style="max-width:360px"
      :key="keyPassangers"
      v-model="totalPassangers"
      :path="path"
      @click="click"
    ></Counter>
    <CounterPackages
      :auto="!autoOpenCounterSeats && showDialog"
      :available="availablePackage"
      style="max-width:360px"
      :key="keyCounterPackages"
      v-model="packages"
      :tour="tour"
      @click="click"
    ></CounterPackages>
  </div>
</template>
<script>
/*const SearchGeneral = () => import("./search/SearchGeneral");*/
/*const HeaderHome = () => import("./HeaderHome");*/

import SearchGeneral from "./search/SearchGeneral.vue";

import HeaderHome from "./HeaderHome";

import SubHeaderHome from "./SubHeaderHome";

const NextDepartures = () => import("./NextDepartures");

const CounterPackages = () => import("./myComponents/CounterPackagesCompress");

const Counter = () => import("./myComponents/CounterSeatsCompress");

const MyNextConfirmTrip = () => import("./MyNextConfirmTrip");

const Footer = () => import("./Footer.vue");

export default {
  components: {
    MyNextConfirmTrip,
    HeaderHome,
    SubHeaderHome,
    SearchGeneral,
    Counter,
    CounterPackages,
    NextDepartures,
    Footer,
  },
  data() {
    return {
      availableSeats: 1,
      availablePackage: 1,
      autoOpenCounterSeats: true,
      isLoadingNextTours: false,
      packages: { box: 0, folder: 0 },
      keyCounterPackages: 81,
      keyPassangers: 98,
      totalPassangers: 1,
      showDialog: false,
      tour: { modal_tour: "" },
      path: "/",
      data: {},
      headerIsLoaded: false,
    };
  },
  watch: {
    totalPassangers(val) {
      this.path = `/search/trip/info/${this.tour.idTour}/track/${this.tour.id}/${this.totalPassangers}`;
    },
    "$route.query"(val) {
      if (val.dialog) {
        this.showDialog = !this.showDialog;
      } else {
        this.showDialog = false;
      }
    },
    "$store.state.company": function(val) {
      this.configPage(this.$store.state.company);
    },
  },
  methods: {
    refreshNextTours() {
      this.$root.$emit("refreshNextTours", false);
    },
    handlerHeaderIsLoaded() {
      this.headerIsLoaded = true;
    },
    configPage(dataFromState) {
      if (!dataFromState) return;
      this.data = { ...dataFromState };
      if (!this.$store.state.isDriver) {
        this.headerIsLoaded = true;
      }
    },
    click() {
      if (!this.$vuetify.breakpoint.xsOnly) {
        this.showDialog = false;
      }
    },
    showCounters(
      tour,
      autoOpenCounterSeats,
      amountFree,
      defaultValuesCounters
    ) {
      this.tour = tour;
      this.availableSeats = amountFree;
      //TODO: get from amoutFree for packages now is adding folders and boxes
      this.availablePackage = amountFree;
      this.autoOpenCounterSeats = autoOpenCounterSeats;

      this.path = `/search/trip/info/${this.tour.idTour}/track/${this.tour.id}/${this.totalPassangers}`;

      console.log("defaultValuesCounters", defaultValuesCounters);

      this.packages.box = defaultValuesCounters.box;
      this.packages.folder = defaultValuesCounters.folder;
      this.totalPassangers = defaultValuesCounters.passenger;

      if (!autoOpenCounterSeats) {
        this.packages.box = 1;
      }

      this.keyCounterPackages++;
      this.keyPassangers++;

      if (this.$vuetify.breakpoint.xsOnly) {
        this.$router.push("?dialog=true");
      } else {
        this.showDialog = true;
      }
    },
  },
  created() {
    this.configPage(this.$store.state.company);
  },
};
</script>
<style>
.sticky-bottom-home {
  position: fixed;
  flex: 1 100%;
  width: 100%;
  bottom: 0;
  background-color: #fff !important;
  z-index: 2;
}

.u-separator-top-home {
  border-top: 1px solid #ddd;
}

.justify-center {
  justify-content: center !important;
}

.fade-enter-active {
  transition: opacity 1s ease-in-out;
}

.fade-enter-to {
  opacity: 1;
}

.fade-enter {
  opacity: 0;
}
</style>
