<script setup>
import axios from "axios";
import { onBeforeMount, ref } from "vue";
import { useBoardDtailStore } from "../stores/useBoardDetailStore";

// const {board, getBoard} = useBoardDtailStore(); ==> 구조분해
const boardDtailStore = useBoardDtailStore();
onBeforeMount(boardDtailStore.getBoard);
</script>

<template>
  <!-- v-if="border" 사용 이유 : 데이터가 없는 상태에서 렌더링시, 에러 발생 가능성이 있어 
      데이터가 있을 때만 렌더링 하도록 유도하기 위해 사용  -->
  <div class="container" v-if="boardDtailStore?.board">
    <div
      class="img"
      :style="{ backgroundImage: `url('${boardDtailStore.board.img}')` }"
    ></div>
    <span class="author">작성자 : {{ boardDtailStore.board.writer }}</span>
    <span class="content">{{ boardDtailStore.board.content }}</span>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  padding: 20px 5px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: space-between;
}

.img {
  padding-top: 60%;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.content {
  font-weight: 900;
  font-size: 20px;
}
</style>
