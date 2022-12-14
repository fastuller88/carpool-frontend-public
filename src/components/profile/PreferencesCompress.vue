<template>
  <v-layout row wrap>
    <v-flex xs12>
      <v-tooltip bottom max-width="200" :color="preferences.smoke.color">
        <span slot="activator" class="highlighted">
          <v-icon size="24" :color="preferences.smoke.color">{{
            preferences.smoke.icon
          }}</v-icon>
        </span>
        <span>{{ preferences.smoke.text }}</span>
      </v-tooltip>
      <v-tooltip bottom max-width="200" :color="preferences.petFriendly.color">
        <span slot="activator" class="px-1 highlighted">
          <v-icon size="24" :color="preferences.petFriendly.color">{{
            preferences.petFriendly.icon
          }}</v-icon>
        </span>
        <span>{{ preferences.petFriendly.text }}</span>
      </v-tooltip>
      <v-tooltip bottom max-width="200" :color="preferences.music.color">
        <span slot="activator" class="px-1 highlighted">
          <v-icon size="24" :color="preferences.music.color">{{
            preferences.music.icon
          }}</v-icon>
        </span>
        <span>{{ preferences.music.text }}</span>
      </v-tooltip>
      <v-tooltip bottom max-width="200" :color="preferences.talk.color">
        <span slot="activator" class="px-1 highlighted">
          <v-icon size="24" :color="preferences.talk.color">{{
            preferences.talk.icon
          }}</v-icon>
        </span>
        <span>{{ preferences.talk.text }}</span>
      </v-tooltip>
    </v-flex>
  </v-layout>
</template>

<script>
export default {
  props: ["preferences"],
};
</script>

<style></style>
