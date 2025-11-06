<template>
  <footer class="footer">
    <p>Copyright &copy;<ins>第五組</ins> All Rights Reserved.</p>
  </footer>
</template>

<script setup>
// Footer 組件不需要額外的邏輯
</script>

<style scoped>
footer {
  padding: 2vw 0;
  font-size: 1.5vw;
  background-color: var(--main-color);
  text-align: center;
  width: 100%;
  margin: 0;
  margin-top: auto;
}

footer p {
  margin: 0;
}

footer ins {
  text-decoration: none;
  font-weight: bold;
}

/* 響應式設計 */
@media (max-width: 768px) {
  footer {
    padding: 1vw 0;
    font-size: 1vw;
    background-color: var(--light-blue);
  }
}
</style>
