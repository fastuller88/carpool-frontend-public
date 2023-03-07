<template>
  <div>
    <div id="searchCar" class="px-2" style="max-width: 600px; margin: auto;">
      <div class="text-xs-center mt-2">
        <h1 class=" textpres2--text font-weight-bold">Nueva solicitud</h1>
      </div>
      <v-layout row wrap class="mt-3">
        <v-flex xs12 px-2 class="box-messg" mx-2>
          Primero buscaremos si alguien viaja en tu ruta en la fecha indicada.
        </v-flex>
        <v-flex mt-3>
          <div>
            <v-layout justify-center row wrap>
              <v-flex>
                <SearchGeneral
                  :isRequest="true"
                  :isFlat="true"
                  key="searchPhone"
                ></SearchGeneral>
              </v-flex>
            </v-layout>
          </div>
        </v-flex>
      </v-layout>
    </div>
  </div>
</template>
<script>
const SearchGeneral = () => import("../search/SearchGeneral");
import store from "../../store";
export default {
  components: {
    SearchGeneral,
  },
  data() {
    return {};
  },
  beforeRouteEnter(to, from, next) {
    if (!store.state.isDriver) {
      next();
    } else {
      next(`/account/change-modal-user?page=${to.path}`);
    }
  },
  watch: {},
  methods: {
    fillTemplateReq() {
      const isEcomiendas = this.$route.query.boxes
        ? true
        : false && this.$route.query.folders
        ? true
        : false;
      let boxes = this.$route.query.boxes;
      let folders = this.$route.query.folders;
      let amountPassengers = this.$route.query.adult;
      let timeDeparture = "08:00";
      let modal = isEcomiendas ? "packages-user" : "passangers-user";

      let placeDeparture = JSON.parse(localStorage.getItem("from"));

      let placeArrival = JSON.parse(localStorage.getItem("to"));

      let dateDeparture = moment(
        this.$route.query.departure_date,
        "DD-MM-YYYY"
      ).format("YYYY-MM-DD");

      let templateRoute = {
        /*backto: this.$route.path,*/
        departure: {
          search: {
            name: placeDeparture,
          },
          meeting: {
            place: placeDeparture,
          },
        },
        arrival: {
          search: placeArrival,
          meeting: {
            place: placeArrival,
          },
        },
        stopover: [],
        tour: [],
        stops: [],
        departureDate: dateDeparture,
        departureTime: timeDeparture,
        seats: amountPassengers,
        automaticBooking: false,
        money: false,
        modalPayment: {
          money: 0,
          oil: 0,
          snacks: 0,
          culture: 0,
          conversation: 0,
        },
        comment: "",
        modalTour: modal,
        moneyForPackages: false,
        packages: {
          box: { total: boxes, price: 0 },
          folder: { total: folders, price: 0 },
        },
      };
      console.log(templateRoute);
      templateRoute = JSON.stringify(templateRoute);
      localStorage.setItem("route", templateRoute);
      this.$router.push(
        this.COMPANY_DOMAIN + "/admin/routes/new/departure-time"
      );
    },
  },
  created() {},
};
</script>
<style>
.box-messg {
  background-color: #f4f4f5 !important;
  color: #909399 !important;
  padding: 12px 12px 12px !important;
  border: #f4f4f5 !important;
  font-size: 12px;
  line-height: 15px;
  border-radius: 3px;
}

</style>
