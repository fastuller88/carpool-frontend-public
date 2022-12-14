<template>
  <v-layout row wrap>
    <v-flex xs6>
      <v-icon small :color="certifications.email.color">
        {{ certifications.email.icon }}
      </v-icon>
      <span :class="certifications.email.color + '--text'">Email</span>
    </v-flex>
    <v-flex xs6>
      <v-icon small :color="certifications.phone.color">
        {{ certifications.phone.icon }}
      </v-icon>
      <span :class="certifications.phone.color + '--text'">Teléfono</span>
    </v-flex>
    <v-flex xs6>
      <v-icon small :color="certifications.identification.color">
        {{ certifications.identification.icon }}
      </v-icon>
      <span :class="certifications.identification.color + '--text'"
        >Doc. identidad</span
      >
    </v-flex>
    <v-flex xs6>
      <v-icon small :color="certifications.license.color">
        {{ certifications.license.icon }}
      </v-icon>
      <span :class="certifications.license.color + '--text'"
        >Lic. conducir</span
      >
    </v-flex>
  </v-layout>
</template>

<script>
export default {
  props: ["certifications"],
};
</script>

<style></style>
