<template>
  <transition name="fade">
    <a-side ref="aside" />
  </transition>
  <div
    class="flex items-center justify-between w-full h-16 px-4 shadow-md bg-primary"
  >
    <div class="flex w-full h-16">
      <div class="flex w-full text-white">
        <div class="flex items-center justify-center">
          <img src="@/assets/logo.png" alt="" class="h-12" />
        </div>
        <div class="flex flex-col self-center">
          <h1 class="heading-2">CHECKIN</h1>
          <span class="text-xs leading-3 uppercase">
            {{ activeGroup.name }}
          </span>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <button
        @click="onLogout"
        class="flex items-center justify-center"
        title="Logout"
      >
        <svg
          class="inline-block w-6 h-6 text-white fill-current"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <path
            d="M497 273L329 441c-15 15-41 4.5-41-17v-96H152c-13.3 0-24-10.7-24-24v-96c0-13.3 10.7-24 24-24h136V88c0-21.4 25.9-32 41-17l168 168c9.3 9.4 9.3 24.6 0 34zM192 436v-40c0-6.6-5.4-12-12-12H96c-17.7 0-32-14.3-32-32V160c0-17.7 14.3-32 32-32h84c6.6 0 12-5.4 12-12V76c0-6.6-5.4-12-12-12H96c-53 0-96 43-96 96v192c0 53 43 96 96 96h84c6.6 0 12-5.4 12-12z"
          />
        </svg>
      </button>
      <button @click="$refs.aside.open()">
        <svg
          class="inline-block w-6 h-6 text-white fill-current"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 448 512"
        >
          <path
            d="M442 114H6a6 6 0 0 1-6-6V84a6 6 0 0 1 6-6h436a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6zm0 160H6a6 6 0 0 1-6-6v-24a6 6 0 0 1 6-6h436a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6zm0 160H6a6 6 0 0 1-6-6v-24a6 6 0 0 1 6-6h436a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6z"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
import ASide from "@/components/ASide";
import { mapGetters, mapActions } from "vuex";

export default {
  components: {
    ASide
  },
  computed: {
    ...mapGetters("auth", ["activeGroup"])
  },
  methods: {
    ...mapActions("auth", ["logout"]),
    onLogout() {
      this.logout();
      this.$router.push("/auth/login");
    }
  }
};
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
</style>
