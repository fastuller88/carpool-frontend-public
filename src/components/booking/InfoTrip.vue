<template>
  <div>
    <div v-if="!showMap" class="px-2">
      <v-slide-y-transition>
        <div class="container-xxl">
          <v-container grid-list-md fill-height v-if="tour">
            <v-layout wrap justify-center row fill-height>
              <v-flex xs12 v-if="tour.route">
                <v-slide-y-transition>
                  <v-layout wrap justify-center row fill-height>
                    <v-card width="630" class="transparent" flat>
                      <v-layout row wrap>
                        <v-flex xs12 mt-1>
                          <h2 class="textpres--text">
                            {{ tour.dapartureDate }}
                          </h2>
                        </v-flex>
                        <v-flex xs12 mt-3>
                          <VerticalTrackInTour
                            :track="tour.trackInTour"
                            :route="tour.route"
                            :idTrack="idTrack"
                          ></VerticalTrackInTour>
                        </v-flex>
                        <v-flex xs12 v-if="isDriver">
                          <v-layout row wrap align-center>
                            <v-flex>
                              <h3 class="textpres3--text">
                                Aportación por {{ descriptionPassanger }}
                              </h3>
                            </v-flex>
                            <v-spacer></v-spacer>
                            <v-flex text-xs-right>
                              <span
                                class="display-1 textpres--text font-weight-bold"
                              >
                                {{ currency }} {{ total }}
                              </span>
                            </v-flex>
                          </v-layout>
                        </v-flex>

                        <v-flex xs12 v-else>
                          <v-layout row wrap align-center>
                            <v-flex>
                              <h3 class="textpres3--text">
                                Solicitud para {{ descriptionPassanger }}
                              </h3>
                            </v-flex>
                            <v-spacer></v-spacer>
                          </v-layout>
                        </v-flex>
                        <v-flex xs12>
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12>
                          <v-layout row wrap>
                            <v-flex xs12>
                              <h3 class="textpres--text">{{ isDriver ?
                                "Conductor" : "Solicitante"}}</h3>
                              <ListProfileButtons
                                :items="[tour.id_company]"
                              ></ListProfileButtons>
                            </v-flex>
                            <v-flex xs12 px-3>
                              <h3 class="textpres3--text font-weight-regular">
                                &ldquo;{{ tour.comment }}&rdquo;
                              </h3>
                            </v-flex>
                            <v-flex xs12 v-if="!owner && isDriver">
                              <ListButtonsWriteTo
                                icon="far fa-comments"
                                :color="'bluelight'"
                                :items="[itemChat]"
                              ></ListButtonsWriteTo>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        <v-flex xs12 v-if="isDriver">
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12  v-if="isDriver">
                          <v-layout row wrap>
                            <v-flex xs12 my-3>
                              <v-icon
                                small
                                :color="tour.automatic.color"
                                class="mr-3"
                                >{{ tour.automatic.icon }}</v-icon
                              >
                              <span class="textpres3--text">{{
                                tour.automatic.text
                              }}</span>
                            </v-flex>

                            <v-flex xs12>
                              <v-divider></v-divider>
                            </v-flex>
                            <Preferences
                              v-if="!isPackage"
                              :preferences="tour.userPreferences"
                            />
                          </v-layout>
                        </v-flex>
                        <v-flex xs12> </v-flex>
                        <v-flex xs12 my-3 v-if="!isPackage && isDriver">
                          <v-layout row wrap>
                            <v-flex xs12>
                              <h3 class="textpres--text">Viajeros</h3>
                            </v-flex>
                            <v-flex xs12>
                              <v-layout row wrap>
                                <v-flex xs12 v-if="tour.bktg.length == 0">
                                  <h3 class="textpres3--text">
                                    Aún no hay viajeros
                                  </h3>
                                </v-flex>
                                <v-flex xs12 v-else>
                                  <ListProfileButtons
                                    :items="tour.bktg"
                                  ></ListProfileButtons>
                                </v-flex>
                              </v-layout>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                      </v-layout>
                    </v-card>
                  </v-layout>
                </v-slide-y-transition>
              </v-flex>
              <v-flex xs12 v-else text-xs-center>
                <v-progress-circular
                  :size="50"
                  color="greenintense"
                  indeterminate
                ></v-progress-circular>
              </v-flex>
            </v-layout>
          </v-container>
        </div>
      </v-slide-y-transition>
      <div
        class="flex justify-center sticky-bottom py-l u-separator-top"
        v-if="!isInfo && isDriver"
      >
        <v-flex xs12 text-xs-center v-if="!owner">
          <v-btn @click="next()" color="btn-pri-medium" dark>
            Reservar
          </v-btn>
        </v-flex>
      </div>
      <div
        class="flex justify-center sticky-bottom py-l u-separator-top"
        v-if="!isInfo && !isDriver"
      >
        <v-flex xs12 text-xs-center v-if="!owner">
          <v-btn @click="gotoInvite()" color="btn-pri-medium" dark>
            Ofrecer viaje a {{ tour.id_company.name }}
          </v-btn>
        </v-flex>
      </div>
    </div>
    <div v-else>
      <v-slide-y-transition>
        <div style="width:100% ! important">
          <Map who="view" :stops="tour.route.stops" :mark="idStop"></Map>
        </div>
      </v-slide-y-transition>
    </div>
    <v-dialog v-model="showOverlapDialog" max-width="360" :fullscreen="true">
      <v-card flat class="pa-4" color="textpres">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center mt-5>
            <v-icon color="primary" size="100px">fas fa-info-circle</v-icon>
          </v-flex>
          <v-flex xs12 text-xs-center py-2 mt-5 px-3 style="max-width:360px">
            <h1 class="white--text">{{ messageOverlaDialog }}</h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-5>
            <v-btn
              large
              style="height:56px;"
              dark
              @click="gotoMessages"
              color="btn-pri-round"
              >Ver reservas</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import VerticalTrackInTour from "../myComponents/VerticalTrackInTour";
import Map from "../admin/route/trip/MapWithRoute";
import ListProfileButtons from "../myComponents/ListProfileButtons";
import ListButtonsWriteTo from "../myComponents/ListButtonsWriteTo";
import Preferences from "../profile/Preferences.vue";

import { HTTP } from "../../app.config";
export default {
  name: "info-trip",
  components: {
    VerticalTrackInTour,
    Map,
    ListProfileButtons,
    ListButtonsWriteTo,
    Preferences,
  },
  data() {
    return {
      isDriver: true,
      messageOverlaDialog: "",
      showOverlapDialog: false,
      isPackage: false,
      totalFolder: 0,
      totalBox: 0,
      isInfo: false,
      snackbar: true,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      idTour: "",
      tour: {},
      showMap: false,
      idStop: 0,
      idTrack: 0,
      totalPassangers: 0,
      total: 0,
      currency: "",
      itemChat: {
        text: "Escribir a ",
        link: "/admin/tours/history/list",
        tour: { id: "" },
      },
      owner: true,
    };
  },
  filters: {},
  computed: {
    descriptionPassanger() {
      let result = "";
      if (this.isPackage) {
        let descFolder =
          this.totalFolder == 1
            ? this.totalFolder + " sobre "
            : this.totalFolder + " sobres ";
        let descBox =
          this.totalBox == 1
            ? this.totalBox + " paquete "
            : this.totalBox + " paquetes ";
        result = this.totalFolder > 0 ? descFolder : "";
        result += this.totalBox > 0 ? descBox : "";
      } else {
        result =
          this.totalPassangers == 1
            ? this.totalPassangers + " viajero"
            : this.totalPassangers + " viajeros";
      }
      return result;
    },
  },
  watch: {
    "$route.query"(val) {
      this.showMap = val.id ? true : false;
      this.idStop = val.id;
    },
  },
  created() {
    this.isPackage =
      this.$route.params.totalFolder && this.$route.params.totalBox;
    this.totalFolder = Number(this.$route.params.totalFolder);
    this.totalBox = Number(this.$route.params.totalBox);
    this.idTour = this.$route.params.idTour;
    this.idTrack = this.$route.params.idTrack;
    this.totalPassangers = this.$route.params.totalPassangers;
    let data = {
      id: this.idTour,
      trackId: this.idTrack,
      counter: this.$route.query.info ? "none" : "add",
      client: localStorage.getItem("companyId"),
    };
    this.isInfo = this.$route.query.info ? true : false;
    HTTP.post("schedule/find/tours/getone", data)
      .then((response) => {
        this.tour = response.data;
        console.log(this.tour);
        this.isDriver = !this.tour.modal_tour.includes("-user");
        this.currency = this.tour.route.tracks[
          this.idTrack
        ].prices.currency.symbol;

        //FIXME: total will be come from backend

        if (this.isPackage) {
          this.total =
            this.tour.packages.box.price * this.totalBox +
            this.tour.packages.folder.price * this.totalFolder;
        } else {
          this.total =
            this.totalPassangers *
            this.tour.route.tracks[this.idTrack].prices.types[1].types.adult
              .value;
        }

        this.itemChat.text += this.tour.id_company.name;
        this.itemChat.link = `/admin/messages/chat/${this.tour._id}?id=${this.tour.id_company._id}&track=${this.idTrack}`;
        this.itemChat.tour = this.tour;
        this.user = this.tour.id_company;
        this.owner = this.user._id == localStorage.getItem("companyId");

        if (!this.isInfo) this.checkIfOverlapBooking();
      })
      .catch((e) => {
        console.log(e);
      });
  },
  mounted() {},
  methods: {
    gotoInvite() {
      if (this.isPackage) {
        this.$router.push(
          `/offer/trip/package/${this.idTour}/track/${this.idTrack}/${this.totalBox}/${this.totalFolder}`
        );
      } else {
        this.$router.push(
          `/offer/trip/passenger/${this.idTour}/track/${this.idTrack}/${this.totalPassangers}`
        );
      }
    },
    gotoMessages() {
      this.$router.replace(this.COMPANY_DOMAIN + "/admin/messages/list");
    },
    checkIfOverlapBooking() {
      let data = {
        idTour: this.idTour,
        idClient: localStorage.getItem("companyId"),
        idTrack: this.idTrack,
      };

      HTTP.post("/external/checkoverlapbooking", data)
        .then((response) => {
          this.showOverlapDialog = response.data.isOverlapBooking;
          this.messageOverlaDialog =
            response.data.type == "bookingInTour"
              ? "Ya tienes una solicitud o reserva en este viaje"
              : "Tienes una solicitud o reserva que se cruza con este viaje";
        })
        .catch((e) => {
          console.log(e);
        });
    },
    next() {
      if (this.isPackage) {
        this.$router.push(
          `/booking/tour/${this.idTour}/track/${this.idTrack}/${this.totalBox}/${this.totalFolder}`
        );
      } else {
        this.$router.push(
          `/booking/tour/${this.idTour}/track/${this.idTrack}/${this.totalPassangers}`
        );
      }
    },
  },
};
</script>
<style>
.sticky-bottom {
  position: -webkit-sticky;
  position: sticky;
  flex: 1 100%;
  bottom: 0;
  background: #fff;
}

.u-separator-top {
  border-top: 1px solid #ddd;
}

.py-l {
  padding-top: 16px !important;
  padding-bottom: 16px !important;
}

.justify-center {
  justify-content: center !important;
}
</style>
