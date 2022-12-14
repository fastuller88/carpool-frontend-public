<template>
  <div class="mx-0">
    <v-flex xs12 mt-3>
      <v-icon :color="preferences.smoke.color" class="mr-2">{{
        preferences.smoke.icon
      }}</v-icon>
      <span class="textpres3--text">{{ preferences.smoke.text }}</span>
    </v-flex>
    <v-flex xs12 mt-3>
      <v-icon :color="preferences.petFriendly.color" class="mr-2">{{
        preferences.petFriendly.icon
      }}</v-icon>
      <span class="textpres3--text">{{
        preferences.petFriendly.text
      }}</span>
    </v-flex>
    <v-flex xs12 mt-3>
      <v-icon :color="preferences.music.color" class="mr-2">{{
        preferences.music.icon
      }}</v-icon>
      <span class="textpres3--text">{{ preferences.music.text }}</span>
    </v-flex>
    <v-flex xs12 mt-3>
      <v-icon :color="preferences.talk.color" class="mr-2">{{
        preferences.talk.icon
      }}</v-icon>
      <span class="textpres3--text">{{ preferences.talk.text }}</span>
    </v-flex>
  </div>
</template>

<script>
export default {
  props: ["preferences"],
};
</script>

<style></style>
