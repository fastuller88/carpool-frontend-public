<template>
  <div>
    <v-flex xs12 text-xs-center v-if="!dialog">
      <div class="time" @click="openDialog">
        <span class="time-text font-weight-black">{{ timeDeparture }}</span>
      </div>
    </v-flex>
    <v-flex xs12 v-show="dialog" hidden-sm-and-down>
      <v-layout wrap justify-center row fill-height>
        <v-card flat>
          <v-flex xs12 text-xs-center class="align-cneter">
            <v-card width="580" class="transparent" flat>
              <v-list subheader one-line>
                <template v-for="item in times">
                  <v-list-tile
                    @click="selectTime(item)"
                    :id="'t' + item.split(':')[0] + item.split(':')[1]"
                  >
                    <v-list-tile-content>
                      <v-list-tile-title class="text-xs-center">
                        <h2
                          :class="
                            isActive(item) ? 'textpres2--text' : 'gris--text'
                          "
                        >
                          {{ item }}
                        </h2>
                      </v-list-tile-title>
                    </v-list-tile-content>
                  </v-list-tile>
                  <v-divider></v-divider>
                </template>
              </v-list>
            </v-card>
          </v-flex>
        </v-card>
      </v-layout>
    </v-flex>
    <v-dialog
      v-model="dialog && $vuetify.breakpoint.smAndDown"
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
          <v-flex xs12 text-xs-center mr-5>
            <span class="font-weight-black subheading">Hora de partida</span
            ><br />
          </v-flex>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-flex xs12 text-xs-center class="align-center">
          <v-list subheader one-line>
            <template v-for="item in times">
              <v-list-tile
                @click="selectTime(item)"
                :id="'t' + item.split(':')[0] + item.split(':')[1]"
              >
                <v-list-tile-content>
                  <v-list-tile-title class="textpres2--text text-xs-center">
                    <h2
                      :class="isActive(item) ? 'textpres2--text' : 'gris--text'"
                    >
                      {{ item }}
                    </h2>
                  </v-list-tile-title>
                </v-list-tile-content>
              </v-list-tile>
              <v-divider></v-divider>
            </template>
          </v-list>
        </v-flex>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import * as _ from "underscore";
import moment from "moment";
export default {
  props: ["loading", "date"],
  data() {
    return {
      dialog: false,
      timeDeparture: "08:00",
      isSameDay: false,
      times: [
        "00:00",
        "00:30",
        "01:00",
        "01:30",
        "02:00",
        "02:30",
        "03:00",
        "03:30",
        "04:00",
        "04:30",
        "05:00",
        "05:30",
        "06:00",
        "06:30",
        "07:00",
        "07:30",
        "08:00",
        "08:30",
        "09:00",
        "09:30",
        "10:00",
        "10:30",
        "11:00",
        "11:30",
        "12:00",
        "12:30",
        "13:00",
        "13:30",
        "14:00",
        "14:30",
        "15:00",
        "15:30",
        "16:00",
        "16:30",
        "17:00",
        "17:30",
        "18:00",
        "18:30",
        "19:00",
        "19:30",
        "20:00",
        "20:30",
        "21:00",
        "21:30",
        "22:00",
        "22:30",
        "23:00",
        "23:30",
      ],
    };
  },
  watch: {
    $route(to, from) {
      // console.log(to)
      let isOpen = to.query.dialog;
      if (isOpen !== "true") this.closeDialog(false);
    },
  },
  computed: {
    newValue: {
      get() {
        return this.value;
      },
      set(newValue) {
        this.timeDeparture = newValue;
        this.$emit("input", newValue);
      },
    },
  },
  methods: {
    isActive(time) {
      let isActive = moment(`${this.date} ${time}`, "YYYY-MM-DD HH:mm").isAfter(
        moment()
      );
      // console.log(isActive)
      return isActive;
    },
    selectTime(val) {
      if (this.isActive(val)) {
        this.newValue = val;
        this.closeDialog();
      }
    },
    closeDialog(back = true) {
      this.dialog = false;
      this.$emit("openDialog", false);
      if (back) this.$router.go(-1);
    },
    openDialog() {
      this.$router.push("?dialog=true");
      this.dialog = true;
      this.$emit("openDialog", true);
      // console.log("moviendo a linea", this.timeDeparture)
      this.$vuetify.goTo(
        `#t${this.timeDeparture.split(":")[0]}${
          this.timeDeparture.split(":")[1]
        }`,
        { duration: 0, offset: 0, easing: "easeInOutCubic" }
      );
    },
  },
  created() {
    let route = JSON.parse(localStorage.getItem("route"));
    if (route.mode) {
      this.timeDeparture = route.departureTime;
    }
  },
  mounted() {
    // console.log("time for ", this.date)
    let isActive =
      moment(this.date, "YYYY-MM-DD").isAfter(moment()) ||
      this.date == moment().format("YYYY-MM-DD");
    let keepReqTime =
      isActive &&
      moment(this.date + " " + this.timeDeparture).isAfter(moment());
    // console.log(keepReqTime)
    let timeAdded = moment().add(2, "hours");
    let isSameDay = timeAdded.format("YYYY-MM-DD") == this.date;
    this.newValue = keepReqTime
      ? this.timeDeparture
      : isSameDay
      ? `${moment()
          .add(2, "hours")
          .format("HH")}:00`
      : "23:59";
    // console.log("initial time ", this.timeDeparture)
    // this.$vuetify.goTo(`#t${this.timeDeparture.split(":")[0]}${this.timeDeparture.split(":")[1]}`, { duration: 0, offset: 0, easing: 'easeInOutCubic' })

    // console.log(this.value)
    // this.newValue = this.value;
  },
};
</script>
<style scoped>
.v-text-field > .v-input__control > .v-input__slot > .v-text-field__slot {
  font-size: 18px !important;
  font-weight: 500 !important;
}

.time {
  position: relative;
  display: inline-flex;
  -webkit-box-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  align-items: center;
  width: 320px;
  max-width: 100%;
  font-size: 5em;
  font-weight: 500;
  line-height: 1;
  background-color: rgb(255, 255, 255);
  color: rgb(5, 71, 82);
  box-sizing: border-box;
  cursor: pointer;
  border-width: 1px;
  border-style: solid;
  border-color: rgb(221, 221, 221);
  border-image: initial;
  border-radius: 2em;
  padding: 3px;
}

.time-text {
  display: inline-block;
  padding-top: 6px;
  padding-bottom: 6px;
  vertical-align: middle;
}

.time::after {
  content: "";
  position: absolute;
  right: 32px;
  top: calc(50% - 8px);
  display: inline-block;
  vertical-align: middle;
  transform: rotate(45deg);
  padding: 5px;
  border-style: solid;
  border-color: rgb(0, 175, 245);
  border-image: initial;
  border-width: 0px 2px 2px 0px;
}

.time > select,
.time > select:focus {
  z-index: 1;
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
  opacity: 0;
  font-size: 16px;
  appearance: menulist-button;
  cursor: pointer;
  outline: none;
}

.time:hover {
  background-color: rgb(237, 237, 237);
}
</style>
