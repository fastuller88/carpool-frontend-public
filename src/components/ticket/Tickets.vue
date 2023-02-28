<template>
  <div id="tickets">
    <div v-if="!showMap" class="px-2">
      <v-slide-y-transition>
        <div class="container-xxl">
          <v-layout wrap justify-center row fill-height align-center>
            <v-card width="580" class="transparent" flat>
              <div v-if="show && tickets.length > 0" ref="content">
                <v-container fluid grid-list-md px-0>
                  <v-layout row wrap px-0>
                    <v-flex xs12 v-if="booking.status === 'cancelled'">
                      <el-alert
                        title="Has cancelado esta reserva"
                        type="error"
                        :closable="false"
                      >
                      </el-alert>
                    </v-flex>
                    <v-flex xs12>
                      <v-list subheader>
                        <v-list-tile avatar>
                          <v-list-tile-avatar>
                            <img
                              size="44px"
                              src="/upload/kombicarnotifications.svg"
                            />
                          </v-list-tile-avatar>
                          <v-list-tile-content>
                            <v-list-tile-title>{{
                              APP_NAME
                            }}</v-list-tile-title>
                          </v-list-tile-content>
                        </v-list-tile>
                      </v-list>
                      <ol>
                        <li>
                          <div class="kirk-message sc-kafWEX kPJDpo">
                            <div class="kirk-message-content">
                              <blockquote>
                                <div
                                  class="kirk-label"
                                  v-if="isBookingPackages"
                                >
                                  <p>
                                    ¡Felicidades {{ user }}! <br />
                                    Ya puedes preparar tu encomienda. <br />
                                    Cuentas con
                                    <strong>{{ company.name }}</strong> para
                                    enviarla.<br /><br />Este es el número de
                                    {{ company.name }}:
                                    <a :href="getFormattUrlForWpp()">{{
                                      tickets[0].company_affiliate.tour.company
                                        .phone.number
                                    }}</a>
                                  </p>
                                </div>
                                <div class="kirk-label" v-else>
                                  <p>
                                    ¡Felicidades {{ user }}! <br />
                                    Ya puedes preparar las maletas para tu
                                    viaje. <br /><br />
                                    <strong>{{ company.name }}</strong> cuenta
                                    contigo para viajar juntos.<br /><br />Este
                                    es el número de {{ company.name }}:
                                    <a :href="getFormattUrlForWpp()">{{
                                      tickets[0].company_affiliate.tour.company
                                        .phone.number
                                    }}</a>
                                  </p>
                                </div>
                              </blockquote>
                            </div>
                            <span
                              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-message-annotation"
                            ></span>
                            <div
                              class="sc-dnqmqq dlUgHq"
                              aria-hidden="true"
                            ></div>
                          </div>
                        </li>
                      </ol>
                    </v-flex>
                    <v-flex xs12 text-xs-center mt-2>
                      <h1 class="textpres2--text font-weight-black">
                        Tu reserva
                      </h1>
                    </v-flex>

                    <v-flex xs12 md12 order-xs2 order-sm2 order-md2 order-lg2>
                      <v-layout row wrap>
                        <v-flex
                          xs12
                          md12
                          v-if="tickets.length > 0"
                          :class="
                            $vuetify.breakpoint.lgAndUp
                              ? ''
                              : 'v-sheet--offset-phone-tickets'
                          "
                        >
                          <TicketCard
                            class="mb-1"
                            v-for="ticket in tickets"
                            :key="ticket._id"
                            :ticket="ticket"
                          ></TicketCard>
                        </v-flex>
                      </v-layout>
                    </v-flex>
                    <v-flex
                      xs12
                      md12
                      order-xs1
                      order-sm1
                      order-md1
                      order-lg1
                      :class="
                        $vuetify.breakpoint.lgAndUp
                          ? ''
                          : 'v-sheet--offset-phone-tickets'
                      "
                    >
                      <v-layout row wrap>
                        <v-flex xs12>
                          <v-card class="radius-12 textpres3--text" flat>
                            <v-card-title primary-title class="py-3">
                              <v-layout row wrap>
                                <v-flex xs12>
                                  <!-- <h3 class="text-uppercase font-weight-bold">¡Felicidades!</h3> -->
                                  <h3 class="text-uppercase font-weight-bold">
                                    {{ $t("booking") }} {{ booking.id_booking }}
                                  </h3>
                                </v-flex>
                                <!--                             <v-flex xs12>
                              <h3>{{client.name}}</h3>
                            </v-flex> -->
                                <v-flex xs12 px-2>
                                  <v-divider></v-divider>
                                </v-flex>
                              </v-layout>
                            </v-card-title>
                          </v-card>
                        </v-flex>
                        <v-flex xs12>
                          <v-card
                            class="radius-12 transition slide-y-transition textpres3--text font-weight-bold"
                            flat
                          >
                            <v-card-title primary-title class="pb-2 pt-0">
                              <v-flex xs12>
                                <span class=" font-weight-black mr-3">{{
                                  convertDate(tour.date_departure)
                                }}</span>
                              </v-flex>
                              <v-flex xs12 mt-3 v-if="parseTour">
                                <VerticalTrackInTourPrev
                                  :tour="parseTour"
                                  idTrack="0"
                                />
                              </v-flex>
                              <v-flex xs12 my-3>
                                <v-divider></v-divider>
                              </v-flex>
                              <v-flex xs12>
                                <v-layout row wrap>
                                  <v-flex xs12>
                                    <v-list one-line>
                                      <template>
                                        <v-list-tile @click="gotoProfile">
                                          <v-list-tile-content
                                            class="text-xs-left"
                                          >
                                            <v-list-tile-title
                                              class="textpres--text text-xs-left"
                                            >
                                              <h4 class="font-weigth-black">
                                                {{ company.name }}
                                              </h4>
                                            </v-list-tile-title>
                                          </v-list-tile-content>
                                          <v-list-tile-avatar>
                                            <img
                                              key="keyAvatar"
                                              :src="company.url_logo"
                                            />
                                          </v-list-tile-avatar>
                                          <v-list-tile-action>
                                            <svg
                                              viewBox="0 0 24 24"
                                              xmlns="http://www.w3.org/2000/svg"
                                              class="kirk-icon sc-bZQynM fUhqYW"
                                              width="24"
                                              height="24"
                                              aria-hidden="true"
                                            >
                                              <polyline
                                                fill="none"
                                                stroke="#708C91"
                                                stroke-width="2"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                stroke-miterlimit="10"
                                                points="9 18 15 12 9 6"
                                              ></polyline>
                                            </svg>
                                          </v-list-tile-action>
                                        </v-list-tile>
                                      </template>
                                    </v-list>
                                  </v-flex>
                                </v-layout>
                              </v-flex>
                              <v-flex xs12 my-3>
                                <v-divider></v-divider>
                              </v-flex>
                            </v-card-title>
                          </v-card>
                        </v-flex>
                        <v-flex xs12>
                          <v-card
                            class="radius-12 textpres3--text font-weight-regular"
                            flat
                          >
                            <v-card-title primary-title class="pt-0 pb-2">
                              <v-flex xs8 mt-1>
                                <h3
                                  class="font-weight-regular font-weight-regular"
                                >
                                  {{ $t("tickets") }}: {{ totalTickets }}
                                </h3>
                              </v-flex>
                              <v-flex
                                xs4
                                class="text-xs-right caja-valores font-weight-regular"
                              >
                                <h3 class="font-weight-regular">
                                  {{ currency }} {{ booking.subtotal }}
                                </h3>
                              </v-flex>
                              <!--
                              <v-flex xs8 mt-1>
                                <h3 class="font-weight-regular">
                                  {{ $t("taxes") }}:
                                </h3>
                              </v-flex>
                              <v-flex xs4 class="text-xs-right caja-valores">
                                <h3 class="font-weight-regular ">
                                  {{ currency }} {{ booking.taxes }}
                                </h3>
                              </v-flex>
                              -->
                              <!--                               <v-flex xs8 mt-1>
                                <h3 class="font-weight-regular">Descuentos:</h3>
                              </v-flex>
                              <v-flex xs4 class="text-xs-right caja-valores font-weight-regular">
                                <h3 class="font-weight-regular">{{currency}} 0.00</h3>
                              </v-flex> -->
                              <v-flex xs8 mt-1>
                                <h3 class="font-weight-regular">
                                  {{ $t("total") }}:
                                </h3>
                              </v-flex>
                              <v-flex
                                xs4
                                class="text-xs-right caja-valores font-weight-regular"
                              >
                                <h3 class=" font-weight-regular">
                                  {{ currency }} {{ booking.total }}
                                </h3>
                              </v-flex>
                            </v-card-title>
                          </v-card>
                        </v-flex>
                      </v-layout>
                    </v-flex>
                    <v-flex
                      xs12
                      order-xs3
                      px-2
                      v-if="booking.status !== 'cancelled'"
                    >
                      <v-list>
                        <template>
                          <v-list-tile
                            @click="$router.push('?dialogcancel=true')"
                          >
                            <v-list-tile-content class="text-xs-left">
                              <v-list-tile-title
                                class="primary--text font-weight-bold"
                              >
                                Cancelar reserva
                              </v-list-tile-title>
                            </v-list-tile-content>
                          </v-list-tile>
                        </template>
                      </v-list>
                    </v-flex>
                  </v-layout>
                </v-container>
              </div>
            </v-card>
          </v-layout>
        </div>
      </v-slide-y-transition>
    </div>
    <div v-else>
      <v-slide-y-transition>
        <div style="width:100% ! important">
          <Map who="view" :stops="parseTour.route.stops" :mark="idStop"></Map>
        </div>
      </v-slide-y-transition>
    </div>
    <v-dialog
      v-model="showDialog"
      transition="dialog-bottom-transition"
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="textpres">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center mt-5>
            <!-- <img src="../../../../../static/img/ilustrations/undraw_towing_6yy4.svg" width="300" /> -->
            <v-icon color="error" size="100px"
              >fas fa-exclamation-triangle</v-icon
            >
          </v-flex>
          <v-flex
            xs12
            text-xs-center
            py-2
            mt-5
            v-if="!showCompleteButton"
            style="max-width:360px"
          >
            <h1 class="white--text">
              Estás a punto de cancelar tu reservación. <br />
            </h1>
          </v-flex>
          <v-flex
            xs12
            class="text-xs-center"
            px-3
            mt-4
            v-if="showCompleteButton"
          >
            <v-icon size="50" color="greenintense">fas fa-check-circle</v-icon
            ><br /><br />
            <v-btn
              large
              dark
              style="height:56px;"
              @click="gotoListMessages"
              color="btn-pri"
              >Continuar</v-btn
            >
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-5 v-else>
            <!-- <v-btn large style="height:56px;" dark @click="$router.go(-1)" color="btn-pri-round">No</v-btn> -->
            <v-btn
              @click="$router.go(-1)"
              color="white"
              style="height:48px; width:48px;"
              fab
              dark
            >
              <v-icon color="primary">close</v-icon>
            </v-btn>
            <v-btn
              large
              style="height:56px;"
              @click="cancelReservation"
              color="button-destruction"
              >Cancelar reserva</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import { HTTP, APP_NAME } from "../../app.config";
import TicketCard from "./TicketCard";
import moment from "moment";
moment.locale("es");
import VerticalTrackInTourPrev from "../myComponents/VerticalTrackInTourPrev";
import ListProfileButtons from "../myComponents/ListProfileButtons";
import Map from "../admin/route/trip/MapWithRoute";
export default {
  components: {
    TicketCard,
    VerticalTrackInTourPrev,
    ListProfileButtons,
    Map,
  },
  data() {
    return {
      showCompleteButton: false,
      showDialog: false,
      totalTickets: 0,
      isBookingPackages: false,
      user: localStorage.getItem("name"),
      APP_NAME: APP_NAME,
      idStop: 0,
      showMap: false,
      pathWithValue: false,
      isLoading: false,
      show: true,
      keyAvatar: 99,
      valid: true,
      booking: {},
      idBooking: null,
      tickets: [],
      client: {},
      currency: "$",
      tour: {},
      company: {},
      idMessage: "",
      rules: {
        required: (value) => !!value || this.$t("required"),
      },
      parseTour: {},
    };
  },
  watch: {
    "$route.query"(val) {
      if (val.dialogcancel) this.showDialog = !this.showDialog;
      else this.showDialog = false;

      this.showMap = val.id ? true : false;
      this.idStop = val.id;
    },
  },
  computed: {},
  methods: {
    gotoListMessages() {
      this.$router.replace(`/none/admin/messages/list`);
    },
    cancelReservation() {
      let data = {
        idTour: this.tour._id,
        idBooking: this.idBooking,
      };

      console.log(data);

      HTTP.post("cancelbooking", data)
        .then((response) => {
          this.showCompleteButton = true;
        })
        .catch((e) => {
          console.log(e);
        });
    },
    formattPhoneNumber(number) {
      if (!number) return "";
      let phone = number.toString();
      phone = "593" + phone.replace(/ /g, "").substring(1);
      return phone;
    },
    getFormattUrlForWpp() {
      return `https://wa.me/${this.formattPhoneNumber(
        this.tickets[0].company_affiliate.tour.company.phone.number
      )}`;
    },
    gotoProfile() {
      let idDriver = this.tickets[0].company_affiliate.tour.company
        ? this.tickets[0].company_affiliate.tour.company._id
        : 0;
      this.$router.push("/user/profile/" + idDriver);
    },
    loadChats() {
      console.log("proceso leer notificacion");
      HTTP.post("message", {
        id: this.idMessage,
        idUsuario: localStorage.getItem("companyId"),
      })
        .then((response) => {
          // this.message.
          this.$store.dispatch(
            "setStatusNotifications",
            localStorage.getItem("companyId")
          );

          console.log("messages", response);
          console.log("mensaje leido");
        })
        .catch((e) => {
          console.log(e);
        });
    },
    arrivalTime(val) {
      return val ? val.substring(0, 5) : "";
    },
    convertDate(val) {
      return moment(val, "YYYY-MM-DD").format("ddd D MMM");
    },
    findBooking() {
      this.tickets = [];
      if (this.idBooking) {
        this.isLoading = true;
        HTTP.get("external/booking/find/" + this.idBooking)
          .then((res) => {
            this.isLoading = false;
            this.booking = res.data;
            if (this.booking) {
              this.show = true;
              this.client = this.booking.client;
              this.tickets = this.booking.tickets;
              this.totalTickets = this.tickets.length;
              this.company = this.tickets[0].company_affiliate;
              this.tickets =
                this.tickets[0].passanger_type == "box" ||
                this.tickets[0].passanger_type == "folder"
                  ? [this.tickets[0]]
                  : this.tickets;
              this.isBookingPackages =
                this.tickets[0].passanger_type == "box" ||
                this.tickets[0].passanger_type == "folder"
                  ? true
                  : false;
              this.tour = this.tickets[0].company_affiliate.tour;
              this.parseTour = {
                route: {
                  tracks: [
                    {
                      departure: this.tour.time_departure,
                      arrival_time: this.tour.arrival_time,
                      lugar_origen: this.tour.track.departure,
                      lugar_destino: this.tour.track.arrival,
                      tramo_secuencial: true,
                      master_path: true,
                      tramo_extendido: this.tour.track_large,
                    },
                  ],
                  stops: this.tickets[0].company_affiliate.stops,
                },
              };
              this.company.url_logo =
                this.company.url_logo != "http://localhost:8080/upload/"
                  ? this.company.url_logo
                  : "/upload/company_default.svg";
              this.keyAvatar++;
            } else {
              this.show = false;
            }
          })
          .catch((e) => {
            console.log(e);
          });
      } else {
        this.tickets = [];
        this.client = {};
        this.company = {};
        this.tour = {};
        this.isLoading = false;
      }
    },
  },
  mounted() {
    this.idBooking = this.$route.params.idBooking;
    if (this.idBooking) {
      this.pathWithValue = true;
      this.findBooking();
      this.show = true;
    }
    {
      this.show = false;
      this.pathWithValue = false;
    }
  },
  created() {
    if (this.$route.params.idMessage) {
      this.idMessage = this.$route.params.idMessage;
      this.loadChats();
    }
  },
};
</script>
<style>
.v-menu__content {
  z-index: 99999 !important;
}

.radius-12 {
  border-radius: 18px !important;
}

.v-icon {
  -webkit-transition: none !important;
}

.avatar--image {
  object-fit: cover;
  border-radius: 50%;
}

.menu-phones {
  background: linear-gradient(302deg, #0a3741, #0a3741) !important;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  -webkit-font-smoothing: antialiased;
}

.kPJDpo.kirk-active .kirk-message-content,
.kPJDpo.kirk-active .kirk-message-annotation {
  margin-left: 96px;
  margin-right: 0px;
  -webkit-box-pack: end;
  justify-content: flex-end;
}

.kPJDpo .kirk-message-content,
.kPJDpo .kirk-message-annotation {
  display: flex;
}

.kPJDpo .kirk-message-content {
  word-break: break-word;
}

.kPJDpo {
  display: flex;
  flex-direction: column;
}

.kPJDpo blockquote {
  display: inline-block;
  padding-bottom: 4px;
  margin: 0px;
}

.kPJDpo.kirk-active .kirk-label {
  color: rgb(255, 255, 255);
  border-top-left-radius: 16px;
  border-bottom-right-radius: 0px;
  background: rgb(5, 71, 82);
  padding-right: 2px !;
}

.kPJDpo .kirk-label {
  position: relative;
  font-size: 16px;
  line-height: 20px;
  padding: 16px;
  border-radius: 0px 16px 16px;
}

.kPJDpo .kirk-label p {
  white-space: pre-line;
  margin: 0px;
}

.iNbrRr {
  padding-top: 8px;
}

ol,
ul {
  list-style: none;
}

.kPJDpo {
  display: flex;
  flex-direction: column;
}

.kPJDpo .kirk-message-content,
.kPJDpo .kirk-message-annotation {
  display: flex;
  margin-left: 15px;
  margin-right: 48px;
  padding-right: 1px;
}

.kPJDpo .kirk-message-content {
  word-break: break-word;
}

.kPJDpo blockquote {
  display: inline-block;
  padding-bottom: 4px;
  margin: 0px;
}

.kPJDpo .kirk-label {
  position: relative;
  color: rgb(5, 71, 82);
  font-size: 16px;
  line-height: 20px;
  padding: 16px;
  border-radius: 0px 16px 16px;
  background: rgba(0, 0, 0, 0.04);
}

.kPJDpo .kirk-label p {
  white-space: pre-line;
  margin: 0px;
}

.kPJDpo .kirk-message-annotation {
  padding-left: 16px;
}

.kPJDpo .kirk-message-content,
.kPJDpo .kirk-message-annotation {
  display: flex;
  margin-left: 15px;
  margin-right: 48px;
}
</style>
