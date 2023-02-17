<template>
  <div>
    <v-divider />
      <v-btn round @click="updateModalUser" class="button-completion mb-3 mt-4">{{
        modeUserText
        }}</v-btn>
  </div>
</template>

<script>
  const actionScope = `loader`;
  import { HTTP } from "../app.config";

  export default {
    data() {
      return {
        data: {},
        modeUserText: null,
      };
    },
    watch: {
      "$store.state.company": function(val) {
        this.configPage(this.$store.state.company);
      },
    },
    methods: {
      configPage(dataFromState) {
        if (!dataFromState) return;
        this.data = { ...dataFromState };
        this.modeUserText = !this.data.is_driver
          ? "Cambiar a modo conductor"
          : "Cambiar a modo pasajero";
      },
      updateModalUser() {
        this.$store.dispatch(`${actionScope}/show`);
        const data = {
          idCompany: this.data._id,
          isDriver: !this.data.is_driver,
        };

        HTTP.post("modaluser", data)
          .then((response) => {
            const data = response.data.data;
            this.$store.commit("setCompany", data);
            this.$store.commit("setIsDriver", data.is_driver);
            this.$store.dispatch(`${actionScope}/hide`);
            /*this.$router.go();*/

            if (this.$route.query.page) {
              const page = this.$route.query.page;
              console.log(this.$route.query.page);
              this.$router.replace(page);
            } else {

              if (this.$route.query.dialogMenu) {
                this.$router.replace("/");
              }
              /*this.$router.replace("/");*/
            }
          })
          .catch((e) => {
            this.$store.dispatch(`${actionScope}/hide`);
            this.$store.dispatch("emitError", e);
          });
      },
    },
    created() {
      this.configPage(this.$store.state.company);
    },
  };
  </script>

    <style></style>
