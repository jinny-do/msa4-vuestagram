import axios from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useBoardDtailStore = defineStore("boardDetail", () => {
  const board = ref(null);

  async function getBoard() {
    try {
      const res = await axios.get(`/data/board.json`);
      board.value = res.data;
    } catch (err) {
      console.log(err);
    }
  }

  return {
    board,
    getBoard,
  };
});
