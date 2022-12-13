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
                          <HeaderHome />
                        </v-flex>

                        <v-flex>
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

                        <v-flex xs12>
                          <v-layout row wrap>
                            <v-flex xs12 my-3>
                              <span
                                class="title secondary--text font-weight-regular"
                                >Próximas salidas
                              </span>
                            </v-flex>
                            <v-flex xs12>
                              <NextDepartures
                                @showCounters="showCounters"
                              ></NextDepartures>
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
          v-if="$vuetify.breakpoint.xsOnly && !isLoadingNextTours"
        >
          <v-btn
            flat
            color="secondary"
            @click="$router.push('/none/admin/routes/new/departure')"
          >
            <v-icon left>add_circle</v-icon>
            <span class="text-lowercase">
              Solictar viaje
            </span>
          </v-btn>

          <v-btn
            flat
            color="secondary"
            @click="$router.push('/none/admin/tours/list-tours')"
          >
            <v-icon left>reorder</v-icon>
            <span class="text-lowercase">Mis solicitudes</span>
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
      style="max-width:360px"
      :key="keyCounterPackages"
      v-model="packages"
      :tour="tour"
      @click="click"
    ></CounterPackages>
  </div>
</template>
<script>
require("../../static/css/style.css");
import * as _ from "underscore";

import { HTTPFREE, HTTP } from "../app.config";

import SearchGeneral from "./search/SearchGeneral";

const TripCard = () => import("./TripCard");

const CounterPackages = () => import("./myComponents/CounterPackagesCompress");

const Counter = () => import("./myComponents/CounterSeatsCompress");

const HeaderHome = () => import("./HeaderHome");

const NextDepartures = () => import("./NextDepartures");

export default {
  components: {
    HeaderHome,
    SearchGeneral,
    TripCard,
    Counter,
    CounterPackages,
    NextDepartures,
  },
  data() {
    return {
      fillingData: false,
      messages: [],
      isDriverModal: false,
      availableSeats: 1,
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
    parseMessages(mess) {
      return _.map(mess, (message) => {
        return {
          id: message._id,
          title:
            message.type == "chat"
              ? message.sender._id == localStorage.getItem("companyId")
                ? message.receiver.name
                : message.sender.name
              : message.content[0].body,
          body: message.tour.track.origin + " - " + message.tour.track.arrival,
          date: message.content[message.content.length - 1].date,
          avatar:
            message.sender._id == localStorage.getItem("companyId")
              ? message.receiver.logo
              : message.sender.logo,
          type: message.type,
          subtype: message.subtype,
          booking: message.booking,
          sender: message.sender,
          read:
            message.content[message.content.length - 1].receiver ==
              localStorage.getItem("companyId") && message.status == "unread"
              ? false
              : true,
        };
      });
    },
    getMessages() {
      this.fillingData = true;
      let companyId = localStorage.getItem("companyId");

      let data = {
        receiver: companyId,
        amount: "unread",
      };

      HTTP.post("usermessages", data)
        .then((response) => {
          this.message = _.filter(response.data.data, (mess) => {
            return (
              mess.status == "unread" &&
              mess.content[mess.content.length - 1].receiver ==
                localStorage.getItem("companyId")
            );
          });
          this.messages = this.parseMessages(this.message);
          this.messages = this.messages.reverse();
          this.fillingData = false;
        })
        .catch((e) => {
          console.log(e);
          this.fillingData = false;
        });
    },
    configPage(dataFromState) {
      if (!dataFromState) return;
      this.data = { ...dataFromState };
      this.isDriverModal = this.data.is_driver;
      if (this.isDriverModal) {
        this.getMessages();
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
      this.autoOpenCounterSeats = autoOpenCounterSeats;

      this.path = `/search/trip/info/${this.tour.idTour}/track/${this.tour.id}/${this.totalPassangers}`;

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
</style>
